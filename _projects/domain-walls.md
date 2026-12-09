---
layout: page
title: Fragmentation of Relativistic Domain Walls
description: ngwall, a Python evolver for relativistic Nambu–Goto domain walls on triangle meshes, run at scale on ASU's Sol supercomputer.
metric: "ngwall · ASU Sol supercomputer"
importance: 4
group: research
icon: mesh
topics:
  - Numerical simulation
  - HPC
  - Cosmology
question: >
  Do closed domain walls break up into stable fragments, the way cosmic-string
  loops do, or does every piece collapse?
evidence:
  - ngwall · Python · RK4
  - Triangle meshes + surgery
  - ASU Sol supercomputer
---

Research with [Prof. Tanmay Vachaspati](https://search.asu.edu/profile/1607556) at Arizona State University, July 2026 – present.

[Code on GitHub (ngwall)](https://github.com/jude2510/ngwall)

### The question

Random closed cosmic-string loops are known to fragment into stable daughter loops that no longer intersect themselves ([Copi & Vachaspati](https://arxiv.org/abs/1010.4030)). Domain walls are the two-dimensional analogue, but walls at rest collapse where strings do not, so the end state could be qualitatively different. Do arbitrary closed walls cascade into stable remnants, or does every fragment collapse?

### What I built

**ngwall** evolves closed domain walls as relativistic Nambu–Goto membranes:

- **Triangle meshes** represent each wall, evolved with fourth-order Runge–Kutta, which conserves energy to about 10⁻⁹ and angular momentum to about 10⁻¹⁰ in smooth evolution and matches the exact collapsing-sphere solution.
- **Self-contact detection and surgery** handle a wall touching itself: contacts are found with a KD-tree, and intercommutation surgery rebuilds the mesh, checked to stay a closed manifold.
- **Recursive cascades** follow every fragment, recording fragmentation trees for a census across random initial shapes.
- **Benchmarks** against a published collapse calculation: run without smoothing or coarsening, the evolver follows a collapsing prolate wall through its cusps, with event times within a few percent and energy conserved to about 10⁻⁶.
- **HPC.** Census runs and resolution checks go out as Slurm job arrays on ASU's Sol supercomputer.

### Where it stands

The current results point to random closed walls collapsing through folds rather than reconnecting the way string loops do. What the folds do in full field theory is the next question. The [repository](https://github.com/jude2510/ngwall) documents the numerics, the open issues, and the plan in detail.
