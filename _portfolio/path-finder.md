---
title: "A* Path Finder Visualizer"
excerpt: "An interactive grid that shows how a pathfinding algorithm searches for a route around walls."
image: "/images/portfolio/drawn_environment.png"
collection: portfolio
date: 2022-12-20
tags: [Algorithms]
rank: 9
---

# Path Finder using the A* Algorithm
This project was created using pygame to visualize the A* algorithm. The A* algorithm is a path finding algorithm that is used in many applications such as Google Maps or robotics. 

Here is the [repository](https://github.com/AkeBoss-tech/path-finder) for this project.

The code from this algorithm is based on this [tutorial by The Coding Train](https://www.youtube.com/watch?v=aKYlikFAV4k) and this [Wikipedia article](https://en.wikipedia.org/wiki/A*_search_algorithm)

<img src='/images/portfolio/random_environment.png'>

## How A* Works
A* prioritizes promising routes using two values: the cost of reaching a node from the start and an estimate of the remaining distance to the goal. That estimate is called a **heuristic**. Adding the two gives the **f-score**, and the algorithm explores the node with the lowest f-score next. Dijkstra's algorithm uses the cost from the start without this estimate of the remaining distance.

### Heuristics
I have two heuristics in this program: the taxicab distance and the Euclidean distance. The taxicab distance is the distance between two points if you can only move horizontally and vertically. The Euclidean distance is the distance between two points if you can move in any direction. You can use either one in the program depending on which one you want to use.

## How to Use
To run the program, download Python and pygame. Then, run the main.py file.

If you don't have pygame, run this command:
`pip install pygame`

Once you run the program, you will see a bunch of questions asking how to set up the environment.
You can choose to create a random environment or create your own. If you choose to create a random environment, you will be prompted to set a probability of a cell being a boundary. A number between 0.3 and 0.4 is usually good.
<img src='/images/portfolio/environment_settings.png'>

Configure these settings and then a window should pop up with the environment. You can right click on the environment to set the start point and scroll to set the end points. You can also click to create walls.

<img src='/images/portfolio/drawn_environment.png'>

Once your environment is created, you can press space to start the algorithm. The algorithm will then run and find the shortest path. Once it finds the shortest path, it will turn the path yellow. The turquoise cells are the cells that have been visited by the algorithm. The gray cells are the cells that have not been visited yet. You will be able to see the algorithm run in real time to see how it works!

Thanks for looking at this project! If you have any questions, feel free to contact me on GitHub.
