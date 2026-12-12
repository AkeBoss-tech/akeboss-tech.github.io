---
title: "Robot Harness Lab"
excerpt: "AI agents improve reusable robot skills, while an independent runtime keeps the final say over what the robot executes."
image: "/images/portfolio/robot-harness-lab/isaac-sim-measurements.png"
collection: portfolio
tags: [AI, Robotics, Agents, Research]
rank: 2
date: 2026-11-13
---

Letting a language model directly control a robot is risky. This project explores a safer split: **agents can propose better skills, but an independent runtime keeps execution authority.** A skill change only reaches the robot after it has been tested on held-out cases, independently graded and approved.

---

## How It Works

The repo is a runnable simulation of the whole loop:

1. A faulty pick-and-place skill runs through a **command gateway**.
2. **Independent task grading** notices that the commands "completed" but left the object in the wrong place.
3. An **improvement agent**, either offline or a live OpenAI model, proposes a bounded parameter repair.
4. The candidate is evaluated on **held-out starting configurations**.
5. Passing candidates are staged as **content-addressed releases**, independently receipted and only then approved for execution.

---

## Components

* **Manager and scheduler** for skill runs and improvement jobs
* **Declarative skill executive** that runs skills as data, not arbitrary code
* **Command gateway** that is the only path to the (simulated) robot
* **Content-addressed releases**, so every deployed skill version is exact and reproducible
* **Independent grader**, kept separate from the agent that wrote the fix
* **Tabletop benchmark** that writes raw records, aggregate counts and a standalone HTML report across seeds

---

## Physics Evidence

<img src='/images/portfolio/robot-harness-lab/isaac-sim-measurements.png' width='100%' align='center' alt='Isaac Sim measurements of a support exchange and a pick-and-place trajectory'>

*Measurements from Isaac Sim. Top: a shelf drops when its old supports are removed with no replacement, and stays level when a replacement is inserted first. Bottom: the measured path of a cube during an articulated pick-and-place. These runs use fixtures and a scripted controller, not an agent-generated policy. They validate the tasks the agents are graded on.*

Built in Python with a pytest suite. It is the agent-safety counterpart to my [dual-arm TAMP research](/projects/tamp-research/).
