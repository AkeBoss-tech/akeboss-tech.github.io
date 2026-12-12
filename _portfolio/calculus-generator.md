---
title: "AP Calculus Problem Generator"
excerpt: "A practice quiz that generates AP Calculus questions, including derivatives and integrals, with plausible wrong answers."
image: "/images/portfolio/home.png"
collection: portfolio
date: 2023-05-20
tags: [Web]
rank: 10
---

I created a program that finds derivatives and integrals for functions used in AP Calculus AB and BC. I started with polynomials, trigonometric functions, logarithms, exponentials, and constants, then added rules for combining them, including the product, chain, and quotient rules for derivatives.

Once those basics were working, I built a multiple-choice quiz around them. Writing believable wrong answers took the longest because I had to think carefully about the mistakes a student might make. That turned out to be an interesting part of the project: knowing how to solve a problem is different from understanding how someone might get it wrong.

Generating suitable questions was another challenge. Even with a limited set of calculus rules, the program could create expressions that were far too long for an AP Calculus quiz. I had to constrain the combinations to keep the problems manageable. In the end, I created 19 question types and a Python quiz program to ask them.

Here is an example of a derivative problem<br/>
<img src='/images/portfolio/derivative.png'>

Here is an example of an integral problem<br/>
<img src='/images/portfolio/integral.png'>

Here is an example of a “set up but do not solve” problem<br/>
<img src='/images/portfolio/revolve.png'>

[Check it out here](https://replit.com/@AkashDubey/CalcFinalProject)