---
title: "Graphs · Combinatorial Optimization"
dek: "Road networks, the internet, molecules, social networks, neural-network computation graphs and agent workflows are all graphs, made of nodes and edges."
ten: "To find the shortest way to school, pretend that water pours out of your front door and runs along every street at the same speed. The first time it reaches a crossing, it has come by the shortest way. Nobody had to compare all the routes. Dijkstra's method does this with a pencil: always look at the place the water reaches next, and write down when it gets there."
try: "Draw six dots, join some of them, and write a number on each line. Give it to a friend and both look for the shortest way from the first to the last dot. Then check with the method in the lab."
mins: 11
quiz:
- q: "What is the difference between a tree of shortest paths and the cheapest tree?"
  a: "The first keeps every distance from one start small. The second keeps the total length of all lines small. They are usually different trees."
- q: "One street pays you 5 to use it. What does Dijkstra do?"
  a: "It may be wrong, because it never looks back at a place it has finished. With negative weights use Bellman–Ford."
- q: "A maximum flow of 12 has been found. How can you prove that no more fits?"
  a: "Show a cut, a set of pipes that separates source and sink, with total capacity 12. Everything has to pass through it."
src: [kreyszig, dijkstra, clrs, detr]
---

Follows Kreyszig sections 23.1–23.8. Matrices help, and nothing else is needed.

## The idea

A **graph** $`G = (V, E)`$ is a set of vertices joined by edges, which may be directed and may carry weights. Combinatorial optimisation asks for the best *discrete* structure inside a graph:

| Problem | Question | Classic algorithm | Cost |
|---|---|---|---|
| Shortest path | cheapest route from $`s`$ to $`t`$? | Moore's BFS (unweighted), **Dijkstra** | $`O(m\log n)`$ with a heap |
| Minimum spanning tree | cheapest way to connect everything? | **Kruskal**, **Prim** (greedy) | $`O(m\log n)`$ |
| Maximum flow | how much can the network carry? | **Ford–Fulkerson** (augmenting paths) | polynomial (Edmonds–Karp) |
| Assignment / matching | best pairing of two sets? | augmenting paths, Hungarian method | $`O(n^3)`$ |

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../../assets/figures/ch23-dijkstra-mst-dark.svg">
    <img alt="The same weighted graph twice. Left: Dijkstra's shortest-path tree from s with each node labelled by its distance (t at 12). Right: the minimum spanning tree found by Kruskal's algorithm, total weight 19." src="../../assets/figures/ch23-dijkstra-mst-light.svg" width="100%">
  </picture>
</p>

<div class="lab" data-lab="route"></div>

The same graph gives **different trees** depending on the question. A shortest-path tree minimises distances *from $`s`$*. A spanning tree minimises the *total* edge weight.

## How it fits together

```mermaid
flowchart TD
    G["Graphs & digraphs (§23.1):<br/>adjacency & incidence matrices"] --> SP["Shortest paths (§23.2–23.3)"]
    G --> ST["Spanning trees (§23.4–23.5)"]
    G --> FL["Flows (§23.6–23.7)"]
    G --> BP["Bipartite graphs (§23.8)"]
    SP --> BF["Bellman's principle:<br/>subpaths of optimal paths are optimal"]
    BF --> DJ["Dijkstra (weights ≥ 0)"]
    ST --> KR["Kruskal: add cheapest edge,<br/>skip cycles"]
    ST --> PR["Prim: grow one tree<br/>by cheapest edge"]
    FL --> FF["Ford–Fulkerson:<br/>augmenting paths"]
    FF --> MC["Max-flow = min-cut"]
    BP --> AS["Matching & assignment"]
```

## Section by section

| § | Idea | Key fact |
|---|---|---|
| 23.1 | **Graphs and digraphs**: degree, paths, cycles, adjacency matrix $`A`$, incidence matrix | $`(A^k)_{ij}`$ = number of walks of length $`k`$ from $`i`$ to $`j`$ |
| 23.2 | **Shortest paths, complexity**: Moore's BFS; polynomial vs exponential time | BFS: $`O(m)`$ for unweighted graphs |
| 23.3 | **Bellman's principle, Dijkstra's algorithm** | $`d(v) = \min_{u}\,[d(u) + w(u,v)]`$ |
| 23.4 | **Shortest spanning trees: greedy (Kruskal)** | sort edges, add if no cycle (union–find) |
| 23.5 | **Prim's algorithm** | grow a single tree from a root |
| 23.6 | **Flows in networks**: capacity, conservation, cuts | flow value $`\le`$ capacity of any cut |
| 23.7 | **Maximum flow: Ford–Fulkerson** | stop when no augmenting path exists ⇒ max-flow = min-cut |
| 23.8 | **Bipartite graphs, assignment problems** | maximum matching via augmenting paths |

### Bellman's principle

> *An optimal path has the property that whatever the first step, the remaining path is optimal from the point that step reaches.*

This one sentence is the foundation of **dynamic programming**. It gives Dijkstra's algorithm here and the **Bellman equation** of reinforcement learning ([Ch. 35](../part-h-math-for-ai/35-reinforcement-learning.md)):

```math
d(v) = \min_{u \to v}\big[d(u) + w(u, v)\big] \qquad\longleftrightarrow\qquad V(s) = \max_a\Big[r(s,a) + \gamma\sum_{s'} P(s'\mid s,a)\,V(s')\Big]
```

### Complexity in one table

| Growth | $`n = 10`$ | $`n = 100`$ | Feasible? |
|---|---|---|---|
| $`n\log n`$ | 33 | 664 | always |
| $`n^3`$ | 1,000 | $`10^6`$ | yes |
| $`2^n`$ | 1,024 | $`10^{30}`$ | no (brute-force TSP and many subset problems) |

## Worth stopping for

- **A neural network is a graph.** Autodiff records the forward pass as a **directed acyclic graph (DAG)** and runs backprop in reverse topological order ([Ch. 26](../part-h-math-for-ai/26-matrix-calculus-autodiff.md)).
- **Agent workflows are graphs.** LangGraph-style orchestration, tool-call plans and multi-agent pipelines are DAGs or state machines. Scheduling them means topological sort plus critical-path analysis ([Ch. 36](../part-h-math-for-ai/36-agentic-workflows.md)). Planning agents search graphs with **A\***, which is Dijkstra plus a heuristic.
- **DETR uses the Hungarian algorithm.** The object-detection transformer matches its predicted boxes to ground-truth boxes with an optimal bipartite assignment (§23.8) at every training step.
- **Graph cuts segment images.** Max-flow/min-cut separates foreground from background in classic computer vision.
- **Graph neural networks** pass messages along edges, using the adjacency matrix of §23.1 as their wiring diagram.

## Where you meet it

| Engineering | AI / computing |
|---|---|
| GPS routing, network routing protocols (OSPF uses Dijkstra) | Computational graphs, autodiff, compilers for ML (XLA, TVM) |
| Power/water/telecom network design (MST, max flow) | Agent planning (A\*, tree search), DAG workflow orchestration |
| Job assignment, transport logistics | GNNs, knowledge graphs, RAG over graphs, bipartite matching losses |

## Where people slip

- Dijkstra **fails with negative edge weights**. Use Bellman–Ford, which also detects negative cycles.
- Greedy algorithms work for spanning trees (matroid structure) but are **not** optimal in general, for example for the travelling salesman problem.
- An adjacency matrix costs $`O(n^2)`$ memory. Use adjacency lists for sparse graphs.

## Run it

```python
import heapq
G = {"s": {"a": 4, "b": 2}, "a": {"c": 3}, "b": {"a": 1, "c": 7}, "c": {}}
dist, pq = {"s": 0}, [(0, "s")]
while pq:
    d, u = heapq.heappop(pq)
    for v, w in G[u].items():
        if d + w < dist.get(v, float("inf")):
            dist[v] = d + w; heapq.heappush(pq, (d + w, v))
print(dist)                       # {'s': 0, 'a': 3, 'b': 2, 'c': 6}
```

```text
{'s': 0, 'a': 3, 'b': 2, 'c': 6}
```

## In the book

- 23.1 Graphs and Digraphs
- 23.2 Shortest Path Problems. Complexity
- 23.3 Bellman's Principle. Dijkstra's Algorithm
- 23.4 Shortest Spanning Trees: Greedy Algorithm
- 23.5 Shortest Spanning Trees: Prim's Algorithm
- 23.6 Flows in Networks
- 23.7 Maximum Flow: Ford–Fulkerson Algorithm
- 23.8 Bipartite Graphs. Assignment Problems
