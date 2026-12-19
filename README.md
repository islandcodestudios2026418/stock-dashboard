# stock-dashboard

A US-stock research dashboard (Next.js 16, React 19) with five rule-based "analyst" scorers, an LLM debate mode, an MCP server so AI agents can pull the same analysis, and a daily pre-market job that posts results to Discord.

> **Status: personal research tool, not investment advice.** The scoring rules were designed around one past breakout (SanDisk, SNDK), and the backtests in `scripts/` have not been checked on untouched out-of-sample data. Treat every signal as a hypothesis.

## Features

- **Charts and indicators:** candlesticks (lightweight-charts), EMA/SMA, MACD, RSI, KDJ, Bollinger, ADX, accumulation, support and resistance levels (`src/lib/indicators.ts`, `src/lib/levels.ts`).
- **Five-analyst consensus:** macro, technical, news/sentiment, fundamentals and risk scorers each give a 0–100 score; a stock is flagged only when all five agree (`src/lib/multi-agent-scoring.ts`).
- **LLM debate:** the same five roles argue in rounds through any LLM provider, then a verdict is drawn (`src/lib/orchestrator.ts`).
- **Panels:** fundamentals, macro, news sentiment, sector heatmap, risk gauge, watchlist.
- **Backtest page** and CLI (`npm run backtest`, `npm run backtest:batch`).
- **MCP server** (`npm run mcp`): `get_price`, `get_indicators`, `get_analysis`, `get_levels`, `search_stocks`.
- **Daily job:** an OpenAB cron asks a CLI agent to analyse the Supabase watchlist with the MCP tools and post to Discord. Architecture: [docs/daily-cron-architecture.md](docs/daily-cron-architecture.md).
- **Broker hook:** Interactive Brokers Client Portal client, paper by default; live orders need `IBKR_LIVE=true` (`src/lib/ibkr-client.ts`).
- **Telegram bot and alerts** routes under `src/app/api/`.

## Data sources

Yahoo Finance (`yahoo-finance2`) and TradingView through the unofficial `@mathieuc/tradingview` client, which needs a TradingView session cookie. Check TradingView's terms before relying on it.

## Run locally

```bash
npm install
npm run check      # checks env vars and Supabase connectivity
npm run dev        # http://localhost:3000
```

Supabase tables: `supabase-schema.sql` (run `npm run setup` once).

## Security

- Every `/api/cron/*` route that runs analysis or writes data needs `CRON_SECRET` (at least 16 characters), sent as `Authorization: Bearer <secret>` (Vercel Cron does this) or `?secret=`. If the variable is missing or short, those routes refuse every request.
- Read-only routes (quotes, news, sectors, summaries) are public.

## Repository notes

`docs/agent-notes/` keeps the AI agents' working notes from development (review queue, PR write-up, steering prompt). They are kept as a record of how the project was built, not as documentation of the current code.

## License

MIT
