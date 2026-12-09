---
layout: page
title: "Price with a Smile: Local Volatility Surface & Backtest"
description: "An arbitrage-free SPX option surface, Dupire local volatility, and a delta-hedging backtest against Black–Scholes."
thumb: /assets/img/projects/thumbs/thumb-price-with-a-smile.jpg
thumb_alt: "SPX implied-volatility smiles against strike over forward on 30 September 2025"
metric: "5h → 12m on HPC · Top project, Erdős 2025"
importance: 4
featured: true
group: quant
topics:
  - Volatility surfaces
  - PDE pricing
  - HPC
---

Final project for The Erdős Institute's Fall 2025 Quantitative Finance Boot Camp, August – November 2025. **Awarded top project** in the boot camp ([certificate](https://www.erdosinstitute.org/certificates/fall-2025/quant-finance-boot-camp/jude-pereira/22f7e94f-62be-49ba-b962-7caea3c96bc3)).

[Code on GitHub](https://github.com/jude2510/price-with-a-smile)

### The question

Do local-volatility surfaces give more stable daily hedges and more accurate prices than the traditional Black–Scholes model with sticky implied volatility? I built the whole pipeline to find out, from raw option quotes to a multi-day backtest, using real SPX option data.

<div class="split" markdown="1">
<div markdown="1">

### The pipeline

1. **Data.** Multi-day SPX option quotes from the Polygon API.
2. **Surface.** An arbitrage-free option-price surface fitted Andreasen–Huge style.
3. **Local volatility.** Extracted from the fitted surface through the Dupire equation.
4. **Pricing.** Option-pricing PDEs solved with Crank–Nicolson.
5. **Backtest.** Daily Δ-hedging over consecutive business-day pairs, against a Black–Scholes sticky-vol benchmark.

</div>
<figure markdown="0">
  <img src="{{ '/assets/img/projects/spx-smiles.png' | relative_url }}" alt="Scatter plot of SPX implied volatility against strike over forward on 30 September 2025, in four groups, each falling from left to right" loading="lazy">
  <figcaption class="caption">SPX implied-volatility smiles on 30 September 2025, from the project's data pipeline.</figcaption>
</figure>
</div>

### Results

- Running each day-pair as a Slurm job array on ASU's Sol supercomputer cut a monthly backtest from **5 hours to 12 minutes**.
- Local volatility gave smoother Δ-hedged P&L and lower pricing error on some days; Black–Scholes with sticky vols stayed competitive but was less stable when the smile shifted.

**Stack:** Python, NumPy, pandas, CVXPY, PyArrow, Matplotlib, Slurm.
