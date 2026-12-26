# Twiggy Genie

A full-stack AI-powered food ordering application built with Node.js, Express, MongoDB, Gemini, and React (Vite).

## Live Deployment

- **Frontend (Vercel):** `https://food-orders-ashen.vercel.app`
- **Backend API (Render):** `https://food-orders-oft1.onrender.com`

> **Note on Cold Starts:** The backend runs on Render's free tier and spins down after 15 minutes of inactivity. The first API request may take **30–50 seconds** while the server wakes up; subsequent requests respond normally.

## Tech Stack

- **Frontend:** React, Vite, Tailwind CSS
- **Backend:** Node.js, Express, Mongoose (MongoDB Atlas), JWT Authentication
- **AI:** Google Gemini API

## Evaluation Results (M6)

| Metric | Result |
| :--- | :--- |
| **Intents Evaluated** | 26 |
| **Task Success Rate** | 25/26 (96.2%) |
| **Constraint Violations** | 0/26 (0.0%) |
| **Avg Tool Calls / Intent** | 2.04 |
| **Avg End-to-End Latency** | 13189 ms |
| **Est. Cost (Paid-Tier Equiv.)** | $0.02094 total ($0.000805/intent)* |      

*Actual spend: $0.00 (Gemini Free Tier). Paid-tier equivalent estimated using Gemini 3.1 Flash-Lite rates ($0.25/1M input, $1.50/1M output).

## Local Setup

### 1. Clone the repository
```bash
git clone [https://github.com/madhuparnabiswas/Food-Orders.git](https://github.com/madhuparnabiswas/Food-Orders.git)
cd Food-Orders