---
title: Notes on CUDA memory for ML beginners
date: 2026-02-08
tag: ML / SYSTEMS
excerpt: Everything I wish someone had told me about device memory, pinned buffers, and profiling before my first training run.
---

My first serious training run spent 40% of its wall-clock time copying tensors. Nobody tells you this because everyone assumes you already know. Here is the short version I wish I'd had.

## The three memories

- **Host (pageable)** — normal RAM. The GPU cannot DMA from it directly; every transfer goes through a hidden staging buffer.
- **Host (pinned)** — page-locked RAM. Transfers are direct and roughly twice as fast, and they can overlap with compute.
- **Device** — the GPU's own memory. Fast, small, and the thing you run out of first.

## The one-liner that matters

```python
loader = DataLoader(dataset, batch_size=256, num_workers=4, pin_memory=True)
```

`pin_memory=True` plus `non_blocking=True` on the `.to(device)` call is the whole trick — the copy for batch *n+1* overlaps with the forward pass of batch *n*.

## Profile before believing anything

```bash
nsys profile -o run python train.py
```

Look at the timeline, not the summary. If the copy stream and the compute stream never overlap, your loader is the bottleneck no matter what the GPU utilization counter claims.

## Rules of thumb

1. OOM at startup is a batch-size problem; OOM mid-epoch is a fragmentation or leak problem.
2. `torch.cuda.empty_cache()` is not a fix; it's a confession.
3. Gradient checkpointing trades ~30% speed for ~50% memory — usually a good deal on consumer cards.
