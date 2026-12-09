---
layout: page
title: Agentic Backtester
description: "LLM agents turn a plain-English trading strategy into Backtrader code, backtest it on real market data, and write up the results."
thumb: /assets/img/projects/thumbs/thumb-agentic-backtester.jpg
thumb_alt: "Diagram: a plain-English strategy goes through four steps (an LLM writes code, market data is fetched, the backtest runs, an LLM writes the report) to a report of return, Sharpe and drawdown"
metric: "< 1 min per backtest · ~$0.05 a run"
importance: 1
featured: true
group: quant
topics:
  - LLM agents
  - Backtesting
  - AWS
---

A public web app: describe a strategy in plain English, and a team of AI agents writes it as code, pulls historical market data, runs the backtest, and reports the results. It runs on Amazon Bedrock AgentCore and is hosted on AWS.

[Live demo](https://main.d1x6utcih65eg5.amplifyapp.com) (capped to a handful of backtests a day) · [Code on GitHub](https://github.com/jude2510/agentic-backtester)

The project started from an AWS sample ([`sample-tech-for-trading`](https://github.com/aws-samples/sample-tech-for-trading), MIT-0), which supplied the idea of agents that write, run, and explain a strategy. My work went into making it **trustworthy and safe to run in public**, because a backtester's real failure mode isn't crashing: it's a confident, well-formatted, wrong answer.

### How a backtest runs

1. **Prepare.** The request is validated and the backtest window resolved to dates, in code.
2. **Strategy generator.** An LLM agent turns the description into [Backtrader](https://www.backtrader.com/) Python, checked against sandbox rules straight away.
3. **Market data.** Fetched over MCP from an AgentCore Gateway backed by an S3 Tables (Apache Iceberg) table, with the returned dates checked against the requested ones.
4. **Backtest.** The generated code runs inside a restricted namespace.
5. **Results.** A second agent writes a schema-validated report from statistics computed in Python.

Each step reports its own status, so an empty result is shown as empty rather than silently papered over.

### What I changed, and what it bought

- **A fixed pipeline instead of an LLM orchestrator.** The sample let a model decide the order of steps; measured, it spent about half of every run choosing what to call next. Code now runs the steps, and models do only the two jobs that need them: a backtest went from 75–85 seconds to under a minute, and from six model calls to one, with 88% fewer input tokens.
- **Deterministic work out of the model.** Dates are resolved in code (the model was backtesting year-old windows), and the summary's arithmetic moved to Python, taking it from 116 to 26 seconds and fixing figures the model had computed wrong.
- **Structured outputs.** Agents moved from Strands to PydanticAI, with typed, validated reports instead of parsed free text.
- **Real, current market data.** A scheduled pipeline from the Massive API replaced a single stale CSV. Writes are atomic Iceberg overwrites, so re-runs are idempotent, coverage is checked explicitly, and alarms fire on both failure and silence.
- **Sandboxing and secrets.** LLM-written code is checked against an import and attribute allowlist and run with restricted builtins; the container holds no long-lived credentials.
- **Cost controls for public hosting.** About $0.05 of model calls per backtest, with atomic DynamoDB counters capping daily and monthly usage, a budget on gross spend, and an async worker to get around Amplify's 30-second limit.
- **Infrastructure as code.** Four AWS CDK stacks replace the sample's shell scripts.

**Stack:** Amazon Bedrock AgentCore (Runtime, Gateway/MCP, Memory, Observability), PydanticAI, Claude models on Bedrock, Backtrader, S3 Tables / PyIceberg, Lambda, DynamoDB, EventBridge, CloudWatch, AWS CDK, Next.js on Amplify.
