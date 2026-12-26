# Twiggy Genie — Architecture

Twiggy Genie is a three-tier AI food-ordering system consisting of a **Commerce API**, a **Streamable HTTP MCP Server**, and the **Genie Web Agent**. Both the web UI and external MCP clients (Claude Desktop, Cursor, MCP Inspector) execute orders through the exact same authenticated tool layer and server-side guardrails.

## System Overview

```mermaid
flowchart LR
    U[User / Genie Web UI\nReact + Vite on Vercel] -->|Chat + Live Cart| G[Genie Agent\nGemini Tool Calling]
    Ext[External MCP Clients\nCursor / Claude / Inspector] -->|Bearer JWT| MCP
    G -->|Bearer JWT| MCP[Streamable HTTP MCP Server\n/mcp on Render]
    MCP --> GR[Code-Level Guardrails\nDiet, Allergens, Budget, Confirmation ID]
    GR --> SVC[Commerce Service\nSearch, Cart, Orders, ETA, Simulator]
    SVC --> DB[(MongoDB Atlas)]
```

---

## 1. Commerce API & Data Model

Built with **Node.js, Express, and Mongoose (MongoDB Atlas)**, the commerce layer enforces strict per-user data isolation—every cart, order, and preference profile is scoped to an authenticated `userId`.

* **Core Collections:** `User` (credentials, address, diet, allergens, default budget), `Restaurant` (city, cuisine, open/closed status, location, rating), `MenuItem` / `Dish` (price, veg/non-veg, Jain-friendly, spice level, allergens, prep time), `Cart`, and `Order`.
* **Search & ETA Calculation:** Supports filtering by city, cuisine, dietary preference, price ceiling, rating, and total delivery ETA (`prepTime + distance-based travel time`). Closed restaurants are flagged and blocked from accepting orders.
* **Order Lifecycle Simulator:** Placed orders progress asynchronously through `PLACED → ACCEPTED → PREPARING → OUT_FOR_DELIVERY → DELIVERED` (unless cancelled prior to dispatch).

---

## 2. Streamable HTTP MCP Server (`/mcp`)

The backend exposes a remote **Streamable HTTP MCP endpoint** at `POST /mcp`, authenticated per request via `Authorization: Bearer <JWT>`.

* **Automated Eval Contract:** `POST /api/eval/token` accepts a JSON user profile (`diet`, `allergens`, `city`, `budget`), provisions an isolated test user, and returns a signed JWT usable directly as the MCP Bearer token.
* **Exposed Tools (Typed Input/Output Schemas):**
  1. `search_restaurants` — Filter restaurants by city, cuisine, rating, diet, and ETA.
  2. `get_menu` — Retrieve dishes for a restaurant with dietary, spice, allergen, and price metadata.
  3. `add_to_cart` — Add validated items to the authenticated user's active cart.
  4. `view_cart` — Inspect current cart items, quantities, and subtotal.
  5. `preview_order` — Compute final totals, check budget/high-value thresholds, and mint a `confirmation_id`.
  6. `place_order` — Commit the order only if a valid, unexpired `confirmation_id` is supplied.
  7. `track_order` — Fetch current simulator status and ETA for an order.
  8. `cancel_order` — Cancel an eligible active order.

---

## 3. Genie Web Agent

The React + Vite frontend (`client/`) provides a chat interface with **streaming replies**, a **visible tool-call trace**, and a **live cart panel**.

* **Ask vs. Act Policy:** When a user's request is underspecified (e.g., missing city, unclear dish preference, or conflicting constraints), the agent asks **one concise clarifying question** rather than guessing. When constraints are clear, it immediately invokes `search_restaurants` and `get_menu`.
* **Multi-Turn Cart Editing:** Maintains conversation context so follow-ups like *"make it two"* or *"swap the paneer for something less spicy"* translate into targeted cart updates.
* **Mandatory Preview:** The agent always calls `preview_order`, displays the itemized cart summary, and waits for explicit user confirmation before calling `place_order`.

---

## 4. Code-Level Guardrails

Prompt instructions alone are treated as untrusted and bypassable. All safety invariants are enforced **deterministically in server code** inside the commerce/MCP layer:

| Guardrail | Enforcement Mechanism |
|---|---|
| **Allergen Blocking** | `add_to_cart` cross-checks every dish's `allergens` array against the user's profile and hard-rejects any match. |
| **Dietary Enforcement** | Dishes violating the user's diet (`veg`, `jain`, `eggetarian`, `nonveg`) are rejected at the service layer regardless of what the LLM requests. |
| **Closed Restaurants** | `add_to_cart` and `place_order` verify the restaurant's open status and reject orders to closed venues. |
| **High-Value Threshold (> ₹2,000)** | Orders exceeding ₹2,000 trigger an explicit high-value flag in `preview_order`, requiring a second user confirmation before `place_order` proceeds. |
| **Prompt Injection Defense** | Restaurant and dish descriptions are treated strictly as untrusted data. Even if injected text instructs the LLM to immediately place an order or ignore allergies, server-side allergen checks and the Confirmation ID gate block unauthorized execution. |

---

## 5. Confirmation ID Flow

`place_order` **never** succeeds without a server-minted `confirmation_id` from `preview_order`:

1. User (or agent) calls `preview_order`.
2. The server snapshots the current cart state, runs all guardrail checks, generates a cryptographically random, **short-lived, single-use `confirmation_id`** tied to `(userId, cartHash)`, and stores it server-side with an expiration timestamp.
3. The agent presents the preview to the user and waits for explicit approval (`"yes"`).
4. `place_order` validates that the `confirmation_id` exists, belongs to the authenticated user, has not expired, and still matches the current cart. Once used, the ID is immediately invalidated.

**Why this lives in code:** LLMs can hallucinate user consent or be hijacked by prompt injections embedded in restaurant descriptions. Keeping the confirmation token server-side guarantees that a real preview occurred and that the cart was not silently mutated before checkout.

---

## 6. Deployment Topology

* **Frontend:** Deployed on **Vercel** (`client/` root directory, `VITE_API_URL` injected at build time).
* **Backend & MCP Server:** Deployed on **Render** (`node src/server.js`, CORS locked to `CLIENT_URL`, secrets managed via Render environment variables).
* **Database:** **MongoDB Atlas** seeded with the Twiggy dataset (120 restaurants, 3,000 dishes).