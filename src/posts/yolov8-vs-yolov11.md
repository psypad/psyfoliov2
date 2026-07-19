---
title: YOLOv8 vs YOLOv11 — What the benchmarks miss
date: 2026-05-02
tag: RESEARCH
excerpt: Notes from the paper — where the newer architecture actually wins on malware image classification, and where it does not.
featured: true
---

We benchmarked YOLOv8 and YOLOv11 on malware image classification for the paper, and the headline numbers say almost nothing. Here is what actually mattered.

## The setup

Both models were trained on the same corpus of binaries rendered as images, same augmentation policy, same schedule. The only variable is the architecture.

## Where v11 wins

- **Small-object sensitivity** — v11's revised neck picks up the short high-entropy bands that mark embedded payloads. On families that pack payloads into small sections, it's several points ahead.
- **Convergence** — it reaches its plateau in roughly two-thirds of the epochs.

## Where it doesn't

On families with large, uniform texture regions the two are statistically indistinguishable. If your dataset skews that way — and most public malware image corpora do — upgrading buys you nothing but a dependency bump.

## The uncomfortable finding

Both models degrade sharply under a family-held-out split:

```text
random split:        97.8% / 98.1%
family-held-out:     71.4% / 73.0%
```

That gap is the real result. The models are excellent at recognizing *families they have seen* and mediocre at generalizing to new ones — which is the case that matters in production. Benchmarks that only report random splits are measuring memorization.
