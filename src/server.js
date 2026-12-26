import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import { StreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/streamableHttp.js";
import authRoutes from "./routes/authRoutes.js";
import commerceRoutes from "./routes/commerceRoutes.js";
import { requireAuth } from "./middleware/auth.js";
import { createTwiggyMcpServer } from "./mcp/mcpServer.js";
import chatRoutes from "./routes/chatRoutes.js";
import Order from "./models/Order.js";
import { syncOrderStatus } from "./services/commerceService.js";

dotenv.config();

const app = express();
app.use(
  cors({
    origin: "*",
    allowedHeaders: ["Content-Type", "Authorization", "mcp-session-id", "mcp-protocol-version"],
    exposedHeaders: ["mcp-session-id"],
  })
);
app.use(express.json());

app.get("/health", (_req, res) => res.json({ status: "ok" }));
app.use("/api", authRoutes);
app.use("/api", commerceRoutes);
app.use("/api", chatRoutes);

// Mount Remote MCP Server at /mcp (Stateless Streamable HTTP)
app.post("/mcp", requireAuth, async (req, res) => {
  try {
    const server = createTwiggyMcpServer(req.user);
    const transport = new StreamableHTTPServerTransport({
      sessionIdGenerator: undefined,
    });

    res.on("close", () => {
      transport.close();
      server.close();
    });

    await server.connect(transport);
    await transport.handleRequest(req, res, req.body);
  } catch (err) {
    console.error("MCP error:", err);
    if (!res.headersSent) {
      res.status(500).json({ error: "Internal MCP server error" });
    }
  }
});

app.get("/mcp", (_req, res) => res.status(405).json({ error: "Method not allowed. Use POST /mcp." }));
app.delete("/mcp", (_req, res) => res.status(405).json({ error: "Method not allowed." }));

const PORT = process.env.PORT || 4000;

const ORDER_TICKER_INTERVAL_MS = 15_000;

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected");

    setInterval(async () => {
      try {
        const activeOrders = await Order.find({
          status: { $nin: ["DELIVERED", "CANCELLED"] },
        });
        for (const order of activeOrders) {
          await syncOrderStatus(order);
        }
      } catch (err) {
        console.error("Order lifecycle ticker error:", err);
      }
    }, ORDER_TICKER_INTERVAL_MS);

    app.listen(PORT, () => console.log(`Foodapp API running on http://localhost:${PORT}`));
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err);
    process.exit(1);
  });