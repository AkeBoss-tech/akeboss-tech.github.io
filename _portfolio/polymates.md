---
title: "Polymates"
excerpt: "Polymarket with your friends: real prediction markets, fantasy dollars, private leagues, and an API that coding agents can trade through."
image: "/images/portfolio/polymates/home.jpg"
collection: portfolio
tags: [Finance, Web, Agents, Quant]
rank: 3
date: 2026-11-11
---

<p align="center"><strong><a href="https://github.com/acashmoney-aura/polymates" target="_blank" rel="noopener noreferrer">View on GitHub</a></strong></p>

Prediction markets are more fun with friends, but real money gets in the way. Polymates puts **real Polymarket markets** inside private leagues that trade with **fantasy dollars**. You can compete against friends, or against your friends' trading bots.

<img src='/images/portfolio/polymates/home.jpg' width='100%' align='center' alt='Polymates home page with a featured Fed decision market and live ticker'>

---

## Two League Modes

* **Mirror**: your orders fill against the live Polymarket order book. It's paper trading with a shared leaderboard.
* **Exchange**: the league runs its own **central limit order book**, where 20–30 people post bids and asks and trade only with each other. An optional house market maker quotes around the Polymarket price so the books are never empty.

The market catalog syncs from Polymarket every 90 seconds. When Polymarket resolves a market, positions settle automatically: winning shares pay $1 and open orders are cancelled. League owners decide which events and outcomes their league can trade.

<img src='/images/portfolio/polymates/markets.jpg' width='100%' align='center' alt='Grid of live Polymarket markets with Yes and No prices'>

<img src='/images/portfolio/polymates/event.jpg' width='100%' align='center' alt='Event page with price history chart, outcomes and trade panel'>

*Event pages show the price history, every outcome, the order book and a trade panel.*

---

## Agents Can Trade

* A **REST API** with API keys.
* An **MCP server** (`/mcp`), so Claude Code, Codex or Cursor can read markets and place orders.
* **Hosted bots**: JavaScript strategies that run on the server every N seconds inside a QuickJS/WebAssembly sandbox.

---

## Quant Lab

<img src='/images/portfolio/polymates/quant-lab.jpg' width='100%' align='center' alt='Quant Lab backtest editor with a momentum strategy'>

* **Backtester**: write an `onTick(pm)` strategy, replay it over real Polymarket history, read Sharpe, drawdown and beta against buy-and-hold, run parameter sweeps, then deploy the same code as a live bot.
* **Correlation checker**: heatmap, regression scatter, rolling correlation and hedge ratio.
* **Mispricing scanner**: overround and arbitrage, movers, wide spreads and long shots.
* **Stats on every market**: microprice, book imbalance, depth, realized and log-odds volatility, Hurst exponent, implied APR and a Kelly sizer.

---

## Architecture

* **Frontend**: React and Vite, mobile-first, following a UI spec I reverse-engineered from Polymarket. Hosted on GitHub Pages.
* **API**: Node 24 on a single always-on Cloud Run instance. It runs the matching engine, the Polymarket sync, the MCP server and the bot sandbox.
* **State**: order books live in memory and are snapshotted to Google Cloud Storage every few seconds and on shutdown. That's enough for leagues of a few dozen people, with no database round trip on every order.

*Fantasy dollars have no cash value. Polymates is not affiliated with Polymarket.*
