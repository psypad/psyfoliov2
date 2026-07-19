---
title: Building Malformer — Transformers vs Malware
date: 2026-06-14
tag: ML / SECURITY
excerpt: A walkthrough of the Malformer pipeline: dataset prep, model architecture, and what the attention maps reveal.
featured: true
---

Malware classification has been stuck on the same trick for a decade: render the binary as a grayscale image, throw a CNN at it, publish the confusion matrix. It works better than it has any right to — but it also plateaus fast. Malformer is my attempt to see whether attention gets us past the plateau.

## The pipeline

The pipeline has three stages:

1. **Dataset prep** — deduplicate samples by fuzzy hash, then split by *family*, not by sample. Random splits leak near-duplicates across train/test and inflate accuracy by several points.
2. **Tokenization** — instead of pixels, treat the binary as a byte sequence and learn a small vocabulary over frequent n-grams.
3. **Training** — a compact encoder-only transformer. Nothing exotic; the wins come from the data handling.

```python
model = MalformerEncoder(
    vocab_size=4096,
    dim=384,
    depth=8,
    heads=6,
    max_len=8192,
)
```

## What the attention maps show

The interesting part isn't the accuracy number — it's *where* the model looks. Attention concentrates on section boundaries, import tables, and the entropy cliffs where packed payloads begin. The model rediscovers, on its own, the same landmarks a human analyst checks first.

> If a model's attention lands where an analyst's eyes would, that's weak evidence it learned structure rather than shortcuts.

## What didn't work

- Byte-level tokenization without n-gram merging — sequences too long, attention too diffuse.
- Pretraining on benign-only corpora — transferred worse than training from scratch.
- Bigger models — past ~30M parameters everything overfit the smaller families.

Full training code and the dataset splits are in the repository. The paper comparing this against the YOLO-based image classifiers is in the works.
