---
title: "Linear Algebra: Matrices, Vectors, Determinants, Linear Systems"
dek: "Machine learning is mostly linear algebra. Every neural network layer, every embedding and every GPU kernel lives in this chapter."
ten: "A matrix is a machine for moving pictures. Draw a cat on a sheet of rubber and the machine can stretch it, turn it, lean it over or flip it, always in the same way everywhere. One number, the determinant, tells you how much bigger the cat got. If that number is zero, the cat has been squashed flat into a line, and no machine in the world can unsquash it."
try: "Draw a face on squared paper. Copy it onto paper where every square is twice as wide, then onto slanted squares. You have just multiplied a face by two matrices."
mins: 12
quiz:
- q: "Five equations, three unknowns, and the rank of A is 3. How many solutions can there be?"
  a: "One or none. Rank 3 leaves no free unknown. If the right-hand side raises the rank to 4, the equations contradict each other and there is none."
- q: "The determinant of a 2 × 2 matrix is -3. What happens to a picture with area 1?"
  a: "It gets area 3, and it is flipped over, like a glove turned from left to right."
- q: "Is $`AB = BA`$?"
  a: "Usually not. Turn and then stretch sideways, or stretch sideways and then turn: the pictures differ."
src: [kreyszig, mit1806, axler, lora]
---

Follows Kreyszig sections 7.1–7.9.

## The idea

A matrix is a **linear map**: it takes vectors to vectors, preserving sums and scalings. One equation sums up the chapter:

```math
A\mathbf{x} = \mathbf{b}, \qquad A \in \mathbb{R}^{m\times n},\ \ \mathbf{x}\in\mathbb{R}^n,\ \ \mathbf{b}\in\mathbb{R}^m
```

It raises three questions. **Does a solution exist? Is it unique? How do I compute it?** The answers come down to one number, the **rank**.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../../assets/figures/ch07-three-fates-dark.svg">
    <img alt="Three 2x2 systems drawn as pairs of lines: intersecting (unique solution), parallel (no solution), coincident (infinitely many)." src="../../assets/figures/ch07-three-fates-light.svg" width="100%">
  </picture>
</p>

<div class="lab" data-lab="grid"></div>

## Map: the fate of $`A\mathbf{x} = \mathbf{b}`$

```mermaid
flowchart TD
    A["Ax = b,  A is m×n"] --> G["Gauss elimination →<br/>row echelon form"]
    G --> R{"rank A = rank [A | b] ?"}
    R -->|no| N["No solution<br/>(inconsistent)"]
    R -->|yes| U{"rank A = n ?"}
    U -->|yes| ONE["Exactly one solution"]
    U -->|"no: r < n"| INF["Infinitely many:<br/>n − r free parameters"]
    ONE --> SQ{"square (m = n)?"}
    SQ -->|yes| INV["det A ≠ 0, A⁻¹ exists,<br/>x = A⁻¹b (Cramer, Gauss–Jordan)"]
```

## Section by section

| § | Idea | Key formula |
|---|---|---|
| 7.1 | **Matrices, vectors**: addition and scalar multiplication | $`(A + B)_{jk} = a_{jk} + b_{jk}`$ |
| 7.2 | **Matrix multiplication**: rows times columns, *not commutative* | $`(AB)_{jk} = \sum_l a_{jl} b_{lk}`$, $`(AB)^T = B^TA^T`$ |
| 7.3 | **Linear systems, Gauss elimination**: row operations → echelon form → back substitution | cost $`\approx \tfrac23 n^3`$ flops |
| 7.4 | **Linear independence, rank, vector space** | rank = number of independent rows = number of independent columns |
| 7.5 | **Existence & uniqueness** | consistent $`\iff \operatorname{rank}A = \operatorname{rank}[A\mid\mathbf{b}]`$ |
| 7.6 | **2nd- and 3rd-order determinants** | $`\det\begin{bmatrix}a&b\\c&d\end{bmatrix} = ad - bc`$ |
| 7.7 | **Determinants, Cramer's rule** | $`x_k = D_k / D`$, $`\ \det(AB) = \det A\,\det B`$ |
| 7.8 | **Inverse, Gauss–Jordan** | $`[A \mid I] \to [I \mid A^{-1}]`$, $`\ (AB)^{-1} = B^{-1}A^{-1}`$ |
| 7.9 | **Vector spaces, inner products, linear transformations** | $`\vert\mathbf{a}\cdot\mathbf{b}\vert \le \Vert\mathbf{a}\Vert\,\Vert\mathbf{b}\Vert`$ (Cauchy–Schwarz) |

<details class="walk" id="walk-gauss" data-walk="ml/gauss"><summary>Gaussian elimination: three equations, one unknown at a time</summary></details>

### Four ways to look at $`A\mathbf{x}`$

| View | Picture | Where you meet it |
|---|---|---|
| **Row view** | each row is a hyperplane, and $`\mathbf{x}`$ is their intersection | solving equations |
| **Column view** | $`A\mathbf{x} = x_1\mathbf{a}_1 + \dots + x_n\mathbf{a}_n`$, a mix of columns | span, rank, least squares |
| **Map view** | $`A`$ moves space: rotate, stretch, shear, project | graphics, robotics, layers of a neural net |
| **Data view** | rows are samples, columns are features | statistics, ML design matrices |

### Rank–nullity: the conservation law of dimensions

```math
\underbrace{\operatorname{rank} A}_{\text{dimensions that survive}} + \underbrace{\operatorname{nullity} A}_{\text{dimensions crushed to } \mathbf{0}} = n
```

### The Invertible Matrix Theorem (square $`A`$): all of these are equivalent

```mermaid
flowchart LR
    I(("A invertible")) --- D["det A ≠ 0"]
    I --- R["rank A = n"]
    I --- K["Ax = 0 only for x = 0"]
    I --- C["columns are a basis of ℝⁿ"]
    I --- E["0 is not an eigenvalue"]
    I --- U["Ax = b has a unique solution for every b"]
```

### Determinant facts that save time

- A row swap flips the sign. Scaling a row by $`c`$ scales $`\det`$ by $`c`$. Adding a multiple of one row to another changes **nothing**.
- For a triangular matrix, $`\det`$ is the product of the diagonal.
- $`\vert\det A\vert`$ is the **volume scaling factor** of the map, and the sign tells you whether orientation is flipped.

## Worth stopping for

- **A neural network layer is $`\sigma(W\mathbf{x} + \mathbf{b})`$.** A transformer forward pass is mostly matrix multiplications such as $`QK^T`$, $`\text{softmax}(\cdot)V`$ and the MLP layers. GPUs and TPUs are machines built for $`C = AB`$.
- **The cost of a matrix multiplication drives AI budgets.** $`C_{m\times n} = A_{m\times k}B_{k\times n}`$ costs $`2mnk`$ FLOPs. That is where the rule *"training ≈ 6 × parameters × tokens FLOPs"* comes from ([Ch. 33](../part-h-math-for-ai/33-efficient-inference.md)).
- **Rank is compressibility.** A $`4096\times 4096`$ weight update of rank 8 needs only $`2\cdot 4096\cdot 8`$ numbers instead of 16.7 M. That is the idea behind **LoRA** fine-tuning ([Ch. 30](../part-h-math-for-ai/30-low-rank-svd-pca.md)).
- **Never compute $`A^{-1}`$ just to solve $`A\mathbf{x} = \mathbf{b}`$.** Elimination or LU factorisation is faster and more accurate ([Ch. 20](../part-e-numerics/20-numeric-linear-algebra.md)).

## Where you meet it

| Engineering | AI / computing |
|---|---|
| Circuit analysis (Kirchhoff), truss forces, chemical balancing | Dense and linear layers, embeddings, attention |
| Markov processes: $`\mathbf{x}_{k+1} = P\mathbf{x}_k`$ | Transformations in graphics (homogeneous coordinates) |
| Finite-element stiffness systems $`K\mathbf{u} = \mathbf{f}`$ | Least squares / linear regression ([Ch. 20](../part-e-numerics/20-numeric-linear-algebra.md)) |

## Where people slip

- $`AB \ne BA`$ in general, and $`AB = 0`$ does **not** imply $`A = 0`$ or $`B = 0`$.
- Cramer's rule is elegant but costs $`O(n \cdot n!)`$ if determinants are expanded naively. Use it for theory and 2×2 or 3×3 hand work only.
- $`\det(A + B) \ne \det A + \det B`$.

## Run it

```python
import numpy as np
A = np.array([[1., 1.], [1., -1.]]); b = np.array([3., 1.])
print(np.linalg.solve(A, b), np.linalg.matrix_rank(A), np.linalg.det(A))  # [2,1] 2 -2
```

```text
[2. 1.] 2 -2.0
```

## In the book

- 7.1 Matrices, Vectors: Addition and Scalar Multiplication
- 7.2 Matrix Multiplication
- 7.3 Linear Systems of Equations. Gauss Elimination
- 7.4 Linear Independence. Rank of a Matrix. Vector Space
- 7.5 Solutions of Linear Systems: Existence, Uniqueness
- 7.6 For Reference: Second- and Third-Order Determinants
- 7.7 Determinants. Cramer's Rule
- 7.8 Inverse of a Matrix. Gauss–Jordan Elimination
- 7.9 Vector Spaces, Inner Product Spaces. Linear Transformations
