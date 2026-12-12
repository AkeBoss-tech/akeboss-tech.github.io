---
title: "Lykke — AI Education Platform"
excerpt: "An AI study platform that turns course materials into explanations, course wikis, and practice tools with source context."
image: "/images/portfolio/lykke/wiki-reading-surface.jpg"
collection: portfolio
date: 2026-05-06
tags: [AI, Web]
featured: true
rank: 2
---

A lecture slide, an assignment, and a set of notes can all explain the same topic in different places. **Lykke** brings course materials into a study workspace so students can ask questions, read explanations, and create practice materials with their class as the starting point.

I work on Lykke as a founding software engineer. My focus is the AI infrastructure that connects course content to useful study experiences.

[Open Lykke](https://getlykke.com/)

## One study task, from material to explanation

Imagine reviewing a graph theory chapter before an exam. The task is not just to find a definition; it is to understand the idea using the notation and examples from class.

1. Course materials from Canvas or uploaded documents become part of a class knowledge base.
2. A question or topic uses that material as context for an explanation.
3. A course wiki organizes the explanation into sections, with source links that help the student check where the information came from.
4. The study workspace offers ways to continue, such as questions, flashcards, or visual explanations.

This is an illustrative study path. The images below show separate examples of the reading and study interfaces, rather than one recorded end-to-end session.

## My contribution

I built core AI workflows for ingesting Canvas course content and uploaded documents, answering questions with course context, and generating study materials. That includes retrieval pipelines, streamed responses, citation handling, and choices about how much source material to include in a model's context.

I also built a distributed course-wiki generation engine. It breaks a large generation task into background work, creates structured sections and interactive artifacts, and keeps different tenants' data separate. That infrastructure matters because a student should not have to keep a browser request open while an entire wiki is being built.

## A design choice: keep the sources close

A fluent explanation can still use the wrong convention or miss something important from a course. My approach is to retrieve relevant material and carry source references into the study experience, giving students a way to inspect the explanation against their materials.

That introduces a tradeoff: a model has limited room for context, while courses can contain many long documents. Retrieval and context budgeting help select material for a question, but they can also miss a relevant passage. Citations make checking possible; they do not guarantee that every answer is correct.

## Examples from the study experience

![Lykke course wiki with structured explanations and a reading interface](/images/portfolio/lykke/wiki-reading-surface.jpg)

*The wiki reading surface organizes a topic into an explanation students can return to while studying.*

![Lykke Visual Lab learning interface](/images/portfolio/lykke/visual-lab-surface.jpg)

*Visual Lab offers another way to explore an idea alongside the reading experience.*

![Lykke library of generated learning artifacts](/images/portfolio/lykke/artifact-library.jpg)

*The artifact library collects generated study materials. A graph theory chapter is one example of source material used for a visual explanation.*

These examples demonstrate product surfaces. They are not evidence of improved grades, learning gains, or equal quality across every course.

## Limits and what I learned

The quality of a study tool depends on the material available to it. Missing files, incomplete extraction, and retrieval mistakes can leave gaps. Generated explanations still need checking, especially when notation or a professor's expectations matter.

This work has made source handling a central part of how I think about educational AI. Generating more content is useful only when a student can navigate it, understand it, and check it. More autonomous study workflows are an ongoing direction, rather than a result established by the screenshots here.

## Under the hood

The system combines a web frontend with backend services for course content, retrieval, and generation. My work includes **Python**, **vector search**, **streamed responses**, and a wiki engine using **MongoDB, SQS, Redis, and AWS ECS** for stored content, queued work, coordination, and background workers.

[Explore more projects](/projects) · [Get in touch](/contact)
