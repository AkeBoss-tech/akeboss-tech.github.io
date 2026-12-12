---
title: "Economic Series Plotter"
excerpt: "A shared tool for turning Federal Reserve and labor statistics data into consistently formatted charts."
image: "/images/portfolio/vis/economic-plotter.png"
collection: portfolio
date: 2024-11-14
tags: [Data, Web]
rank: 3
---

<img src='/images/portfolio/vis/economic-plotter.png' width='100%' align='center'>

[Repository](https://github.com/AkeBoss-tech/FEDChallenge) - [Demo](https://fedchallenge-graphs.streamlit.app/)

## Inspiration
This project was made for the FED Challenge. The goal was to create a tool that would help our team graph FED and BLS data. Instead of having to download the data as CSVs and then graph it, this website does it all for us with consistent formatting.

## Description
This project uses the FRED and BLS APIs to get data and then graphs it using Matplotlib and Seaborn. Initially, I just had a Python function that I ran to create graphs, but I decided to make it a Streamlit app so that it would be easier to use and share.