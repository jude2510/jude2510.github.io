---
layout: page
title: Fraud Detection with Deep Learning
description: "An unsupervised autoencoder for card fraud, built on 600,000 real transactions with a team of five."
metric: "0.80 ROC-AUC · 1st prize, Erdős 2025"
importance: 5
group: quant
topics:
  - Anomaly detection
  - Autoencoders
  - Unsupervised learning
---

Final project for The Erdős Institute's Summer 2025 Deep Learning Boot Camp, May – August 2025. I led a team of five Ph.D. students and postdocs. **Awarded first prize** ([certificate](https://www.erdosinstitute.org/certificates/summer-2025/deep-learning-boot-camp/jude-pereira/c28e1241-92a0-4940-9731-483fec9144c3)).

[Code on GitHub](https://github.com/edelman-munoz/Fraud_Detection_Erdos_Deep_Learning)

### The problem

Unlike telling a cat from a dog, nobody can spot a fraudulent transaction by eye, and labels are scarce in practice. We built an **unsupervised** detector on the IEEE-CIS Fraud Detection dataset: about 600,000 real-world card transactions with 368 mostly anonymized features, many of them largely missing.

### The approach

- **Baselines.** Isolation forest, a multivariate Gaussian, and a Gaussian mixture model.
- **Model.** An autoencoder that compresses each transaction to an 8-dimensional latent space and flags those it reconstructs worst, aggregated per user.
- **Evaluation.** Careful train/validation/test splits to avoid leakage, with thresholds set on validation data only.

<div class="split" markdown="1">
<div markdown="1">

### Results

| Model | ROC-AUC | Recall | Precision |
|---|---|---|---|
| **Autoencoder** | **0.802** | **71.8%** | **34.6%** |
| Gaussian mixture | 0.773 | 67.6% | 18.4% |
| Multivariate Gaussian | 0.771 | 67.4% | 18.4% |
| Isolation forest | 0.738 | 64.6% | 7.5% |

The autoencoder nearly doubled the precision of the best baseline while also raising recall.

</div>
<figure markdown="0">
  <img src="{{ '/assets/img/projects/fraud-roc.png' | relative_url }}" alt="ROC curves for two thresholding rules: the average rule reaches AUC 0.802 and the fraction rule 0.737, both above the chance diagonal" loading="lazy">
  <figcaption class="caption">ROC curves of the autoencoder under two user-level aggregation rules.</figcaption>
</figure>
</div>
