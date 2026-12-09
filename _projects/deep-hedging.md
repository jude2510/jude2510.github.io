---
layout: page
title: Deep Hedging
description: "Neural networks that hedge options under transaction costs, here with the volatility regime hidden from them."
metric: "Within 2% of the regime-aware oracle"
importance: 3
featured: true
thumb: /assets/img/projects/thumbs/thumb-deep-hedging.jpg
thumb_alt: "Out-of-sample P&L distributions on 100,000 paths for the Markov-delta oracle (score 2.181), a simple network (2.718) and a recurrent network (2.219)"
group: quant
topics:
  - Derivatives hedging
  - Deep learning
  - Risk measures
---

Final project for The Erdős Institute's Summer 2026 Quantitative Finance Boot Camp, May – July 2026, with Francis White, Ahmadreza Khazaeipoul, Antareep Gogoi, and Gabriella Torres Nothaft.

[Code on GitHub](https://github.com/gtnothaft/deephedging) · [my part](https://github.com/gtnothaft/deephedging/tree/main/deep_hedging_markov)

### The idea

Textbook delta hedging assumes you can rebalance continuously, for free, in a market whose parameters you know. Real hedging happens at discrete times, every trade costs money, and volatility changes without warning. Deep hedging, following Buehler, Gonon, Teichmann and Wood (2019), drops the pricing formula: a neural network chooses the hedge position at each rebalancing date and is trained directly on simulated price paths to minimize a risk measure of the final profit and loss.

### My part: hedging when volatility switches regimes

I built the experiments in a market whose volatility jumps between 20% and 70% according to a hidden two-state Markov chain. The network never sees which regime it is in; the benchmark is the Markov delta, an oracle that does. Both are scored on CVaR at 50% of the hedged P&L (lower is better), out of sample on 100,000 paths.

- **Black–Scholes baseline first.** Replicating Section 4.2 of the paper showed a recurrent network, which sees its own previous position, nearly matching the Black–Scholes delta while a simple network does not.
- **Hidden regime, stock only.** The recurrent network scored **2.22 against the oracle's 2.18**, within 2% of a strategy that knows the regime.
- **Adding an option as a second instrument.** A 60-day out-of-the-money call's price leaks information about the hidden regime. With it, the two-instrument oracle's score falls to 0.90, roughly half the stock-only cost, and the network learns to use the extra signal too.

<figure>
  <img src="{{ '/assets/img/projects/deep-hedging-markov.png' | relative_url }}" alt="Three panels: out-of-sample P&L distributions for the Markov-delta oracle, a simple network and a recurrent network; the simple network's average position by regime; and the recurrent network's position as a function of its previous position" loading="lazy">
  <figcaption class="caption">Out-of-sample P&amp;L distributions (left) and the hedge positions the networks learn under hidden regimes.</figcaption>
</figure>

### Team results

- Optimized CVaR and entropic risk under proportional transaction costs and discrete rebalancing, across simulated Black–Scholes, Markov-switching, and Heston markets.
- With 1% transaction costs, a network hedge cut the mean P&L loss by **53%** relative to Black–Scholes delta hedging.
- With 0.5% costs in the Heston market, the network hedge **outperformed the analytical Heston delta**.

**Stack:** Python, PyTorch, NumPy, SciPy.
