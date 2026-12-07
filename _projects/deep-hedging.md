---
layout: page
title: Deep Hedging
description: Neural networks that hedge options under transaction costs, trained on Black–Scholes, regime-switching, and Heston markets.
importance: 3
featured: true
group: quant
topics:
  - Derivatives hedging
  - Deep learning
  - Risk measures
---

Final project for The Erdős Institute's Summer 2026 Quantitative Finance Boot Camp, May – July 2026, with Francis White, Ahmadreza Khazaeipoul, Antareep Gogoi, and Gabriella Torres Nothaft.

[Code on GitHub](https://github.com/gtnothaft/deephedging)

### The idea

Textbook delta hedging assumes you can rebalance continuously and for free. Real hedging happens at discrete times and every trade costs money. Deep hedging, following Buehler, Gonon, Teichmann and Wood (2019), drops the pricing formula entirely: a neural network chooses the hedge position at each rebalancing date and is trained directly on simulated price paths to minimize a risk measure of the final profit and loss.

### What we did

- Trained neural-network hedging strategies on simulated **Black–Scholes**, **Markov-switching volatility**, and **Heston** price paths.
- Optimized **CVaR** and **entropic risk** of the hedged P&L under proportional transaction costs and discrete rebalancing.
- Benchmarked against analytical Black–Scholes and Heston delta hedges.

### Results

- With 1% transaction costs, the network cut the mean P&L loss by **53%** relative to Black–Scholes delta hedging.
- With 0.5% costs in the Heston market, it **outperformed the analytical Heston delta**.
