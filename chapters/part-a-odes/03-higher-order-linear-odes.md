---
title: "Higher-Order Linear ODEs"
dek: "Find the roots of a polynomial and you know how every solution behaves."
ten: "Think of a song made by several musicians at once. One hums and gets quieter, one hums and gets louder, one wobbles up and down. If you know each musician, you know the whole song. For these equations the musicians are numbers called roots. If even one of them gets louder and louder, in the end you hear only that one."
try: "Start with 1, 1 and keep adding the last two numbers: 1, 1, 2, 3, 5, 8, 13, 21. Divide each by the one before. The answers settle at 1.618. That is a root taking over."
mins: 7
quiz:
- q: "A system has the roots -5, -0.1 and 0.02. Is it stable?"
  a: "No. One root to the right of zero is enough. $`e^{0.02x}`$ starts small and wins in the end."
- q: "The root -2 appears three times. Which solutions belong to it?"
  a: "$`e^{-2x}`$, $`x e^{-2x}`$ and $`x^2 e^{-2x}`$. Three copies of a root need three different solutions."
- q: "Why does a bending beam need four conditions at its ends?"
  a: "Its equation has a fourth derivative, so there are four free constants. Two conditions at each end settle them."
src: [kreyszig, mit1803, s4, mamba]
---

Follows Kreyszig sections 3.1–3.3. Read first: [Ch. 2](02-second-order-linear-odes.md).

## The idea

Chapter 2 extends from order 2 to any order $`n`$ almost word for word:

```math
y^{(n)} + p_{n-1}(x)\,y^{(n-1)} + \cdots + p_1(x)\,y' + p_0(x)\,y = r(x)
```

- The homogeneous solutions form an **$`n`$-dimensional** vector space, so you need $`n`$ independent solutions.
- Independence is tested with the $`n \times n`$ **Wronskian** determinant.
- With constant coefficients, everything reduces to the **roots of a degree-$`n`$ polynomial**.

<div class="lab" data-lab="roots"></div>

## How it fits together

```mermaid
flowchart TD
    A["n-th order linear ODE"] --> B{"r(x) = 0 ?"}
    B -->|yes| C["Homogeneous:<br/>n independent solutions"]
    B -->|no| D["y = y_h + y_p"]
    C --> E["Constant coeffs:<br/>λⁿ + aₙ₋₁λⁿ⁻¹ + … + a₀ = 0"]
    E --> F["simple real root λ → e^(λx)"]
    E --> G["root of multiplicity m →<br/>e^(λx), x·e^(λx), …, x^(m−1)·e^(λx)"]
    E --> H["complex pair α ± iω →<br/>e^(αx)cos ωx, e^(αx)sin ωx"]
    D --> I["Undetermined coefficients"]
    D --> J["Variation of parameters<br/>(n×n Cramer's rule)"]
    C --> W["Wronskian W ≠ 0 ⇔ basis"]
```

## Section by section

| § | Idea | Key formula |
|---|---|---|
| 3.1 | **Homogeneous linear ODEs**: superposition, basis of $`n`$ solutions, Wronskian | $`W = \det\big[y_j^{(i)}\big]_{i=0..n-1}`$ |
| 3.2 | **Constant coefficients**: characteristic polynomial, multiple and complex roots | $`y = e^{\lambda x}`$ with $`P(\lambda) = 0`$ |
| 3.3 | **Nonhomogeneous**: undetermined coefficients and variation of parameters | $`y_p = \sum_k y_k \int \frac{W_k\, r}{W}\,dx`$ |

### Reading the roots

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../../assets/figures/ch03-roots-to-behaviour-dark.svg">
    <img alt="Left: four sets of characteristic roots plotted in the complex plane, with the stable left half-plane shaded. Right: the matching solution curves: decay, growth, pure oscillation, damped oscillation." src="../../assets/figures/ch03-roots-to-behaviour-light.svg" width="100%">
  </picture>
</p>

| Where is the root $`\lambda`$? | What the mode $`e^{\lambda x}`$ does |
|---|---|
| Real, negative | decays monotonically |
| Real, positive | grows exponentially (**unstable**) |
| Purely imaginary $`\pm i\omega`$ | oscillates forever at frequency $`\omega`$ |
| Complex, $`\operatorname{Re}\lambda < 0`$ | oscillates while decaying |
| Repeated (multiplicity $`m`$) | multiplied by $`1, x, \ldots, x^{m-1}`$ (resonance-like) |

**Rule of thumb:** a system is stable when **every root lies in the left half-plane**. This one rule underlies control theory, filter design and numerical stability.

### Flagship application: the elastic beam

The Euler–Bernoulli beam is a **fourth-order** ODE:

```math
EI\, y''''(x) = f(x)
```

Here $`y`$ is the deflection, $`E`$ is Young's modulus, $`I`$ is the area moment of inertia and $`f`$ is the load per unit length. A clamped end gives $`y = y' = 0`$, a free end gives $`y'' = y''' = 0`$, and a simply supported end gives $`y = y'' = 0`$. Bridges, aircraft wings and MEMS cantilevers are all designed with this equation.

## Worth stopping for

- **Linear algebra in disguise.** The solutions form a vector space and the Wronskian is a determinant. A higher-order ODE is equivalent to a first-order **system** $`\mathbf{y}' = A\mathbf{y}`$ ([Ch. 4](04-systems-phase-plane.md)), and the characteristic polynomial of the ODE is exactly $`\det(A - \lambda I)`$ for that system's matrix.
- **Roots are "poles".** In signal processing and control, these same roots appear as poles of a transfer function ([Ch. 6](06-laplace-transforms.md)). Engineers talk about "moving poles left" to make a system settle faster.
- **Linear recurrences behave the same way.** $`a_{n+2} = a_{n+1} + a_n`$ (Fibonacci) is solved by $`a_n = r^n`$ with $`r^2 = r + 1`$. The golden ratio is a characteristic root.

## Where you meet it

| Engineering | AI / computing |
|---|---|
| Beam deflection, vibration of shafts, multi-mass systems | Stability of linear recurrences, IIR filters and RNN linearisations |
| Higher-order filters (Butterworth, Chebyshev) | Linear state-space layers (S4/Mamba family) are built from the same modes $`e^{\lambda t}`$ |

## Where people slip

- A repeated root of multiplicity $`m`$ needs **$`m`$** solutions ($`x^k e^{\lambda x}`$), not one.
- Complex roots come in **conjugate pairs** when the coefficients are real. Use the real pair $`e^{\alpha x}\cos\omega x`$ and $`e^{\alpha x}\sin\omega x`$.
- Polynomial root-finding is ill-conditioned for high degree ([Ch. 20](../part-e-numerics/20-numeric-linear-algebra.md)). Use eigenvalue solvers numerically, not closed forms.

## Run it

```python
import numpy as np
# y'''' + 2y'' + y = 0  →  (λ² + 1)² = 0  → double roots ±i
print(np.roots([1, 0, 2, 0, 1]).round(4))
# basis: cos x, sin x, x·cos x, x·sin x   (the x-factors grow → resonance!)
```

```text
[-0.+1.j -0.-1.j  0.+1.j  0.-1.j]
```

## In the book

- 3.1 Homogeneous Linear ODEs
- 3.2 Homogeneous Linear ODEs with Constant Coefficients
- 3.3 Nonhomogeneous Linear ODEs
