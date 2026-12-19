---
title: "cuRobo Metal"
excerpt: "NVIDIA's cuRobo motion-planning library, reimplemented to run on Apple Silicon GPUs with Metal and PyTorch."
image: "/images/portfolio/curobo-metal/franka-motion-plan.gif"
collection: portfolio
tags: [Robotics, GPU, Open Source, Python]
rank: 4
date: 2026-09-17
---

<p align="center"><strong><a href="https://github.com/AkeBoss-tech/curobo-metal" target="_blank" rel="noopener noreferrer">View on GitHub</a> · <a href="https://pypi.org/project/curobo-metal/" target="_blank" rel="noopener noreferrer">PyPI</a></strong></p>

NVIDIA's [cuRobo](https://github.com/NVlabs/curobo) is a fast GPU library for robot kinematics, collision checking, inverse kinematics and motion planning, but it only runs on CUDA. **cuRobo Metal** is a drop-in replacement for Apple Silicon. It installs under the same `curobo` Python namespace, so existing robotics code runs on a Mac by changing only its dependency.

<img src='/images/portfolio/curobo-metal/franka-motion-plan.gif' width='100%' align='center' alt='A Franka arm following a joint-space plan generated on Apple Metal'>

*A Franka arm following a joint-space motion plan computed on an Apple GPU.*

```bash
pip install curobo-metal
```

---

## What's Implemented

* **Differentiable PyTorch (CPU and MPS)** versions of forward kinematics, collision, costs, IK and trajectory optimization
* **Runtime-compiled Metal kernels** for fused serial-chain kinematics and primitive collision queries
* Geometric planning, mesh, voxel/SDF, ESDF and whole-body implementations, each behind an explicit contract
* A dependency-free adapter that reads cuRobo's own robot configuration files, such as `franka.yml`

---

## Proving It's a Drop-In

Compatibility is checked against one pinned cuRobo V2 commit, not just claimed:

* The public API matches exactly for **24 modules, 122 exports and 10 callable signatures**.
* **571 of 586** audited modules resolve. The 15 partial ones are two perception internals and 13 bundled examples.
* All **171 compatibility targets** mined from cuRobo's docs, examples, tests and downstream projects resolve.
* **30 real cuRobo applications** run unchanged from the installed wheel, with paired CUDA results to compare against.
* Independent **NumPy reference implementations** and replay fixtures check numerical correctness.

---

## Performance: Apple M4 vs. RTX 3090

| Workload | Apple M4 (Metal) | RTX 3090 (CUDA) |
|---|---|---|
| Forward kinematics, batch 1,024 | 3.79 ms | 0.372 ms |
| Moved-target IK | 17.9 ms | 5.87 ms |
| Joint-space motion plan | 110 ms | 89.9 ms |

Release 1.0.1 made IK about **17× faster** than 1.0.0 (315 ms to 17.9 ms) and forward kinematics 2.5× faster. A full motion plan on a laptop GPU is now within about 20% of a desktop RTX 3090. Cold starts are faster on the M4: about 53 ms for the first FK call versus 212 ms on the 3090.

This is part of my robotics research toolchain, alongside [dual-arm TAMP](/projects/tamp-research/) and [Robot Harness Lab](/projects/robot-harness-lab/).
