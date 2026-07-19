---
title: Why I rebuilt my site as a terminal
date: 2025-12-17
tag: SYSTEMS
excerpt: Design notes on psypad.sys v2 — the boot sequence, the HUD frame, and designing for signal over noise.
featured: true
---

Portfolio sites all look the same because they're all optimized for the same thing: not scaring recruiters. I decided to optimize for something else — making the site feel like the machine it was built on.

## The premise

The site pretends to be a piece of system software. Not a skeuomorphic fake terminal with green phosphor and scanlines — a *design system* borrowed from two places that rarely meet:

- Swiss International Style posters: strict grid, flat color blocks, zero border radius.
- The visual vocabulary of a hacker's machine: boot logs, mono labels, file paths, HUD brackets.

## The boot sequence

The first thing you see is a loading strip that types through `MOUNTING FILESYSTEM... RESOLVING SYSTEM.USER... STATUS: ONLINE`. It's fake, obviously — but it sets the contract: this site is a *system*, and every page is a module of it.

## Signal over noise

The discipline that made it work was subtraction. One accent color doing real work. Mono type reserved for metadata, never body copy. Animations that snap instead of ease. Every decorative element earns its place by carrying information — a section number, a timestamp, a status.

If a pixel isn't signal, it's noise wearing a costume.
