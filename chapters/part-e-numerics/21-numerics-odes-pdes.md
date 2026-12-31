---
title: "Numerics for ODEs and PDEs"
dek: "Every weather forecast, crash test and diffusion-model image is produced by a numerical solver taking small time steps."
ten: "A film is made of still pictures, and if you show enough of them per second it looks like real movement. Computers make weather forecasts in the same way, one still picture after another, each worked out from the last. If the steps between pictures are too long, something funny happens: a tiny wobble grows at every step until the picture is all zigzag. Then the forecast is nonsense, although every single step was worked out correctly."
try: "Walk in a circle with your eyes closed, opening them only every tenth step. Then every third step. Which circle was rounder?"
mins: 12
quiz:
- q: "You make the space grid twice as fine. What must happen to the time step of the simple heat scheme?"
  a: "It must become four times smaller, since $`k \\le h^2/2`$. In total that is eight times the work in one dimension."
- q: "Euler with 1000 steps or RK4 with 100?"
  a: "RK4 uses 400 evaluations and is usually far more accurate. The order of a method beats patience."
- q: "A solver is accurate on paper and explodes in practice. What did you forget?"
  a: "Stability. The step must fit the fastest thing in the system, even if you do not care about that thing."
src: [kreyszig, cfl, ddim, edm, dpmsolver, neuralode]
---

Follows Kreyszig sections 21.1–21.7. Read first: [Ch. 1](../part-a-odes/01-first-order-odes.md), [Ch. 12](../part-c-fourier-pdes/12-partial-differential-equations.md), [Ch. 19](19-numerics-in-general.md).

## The idea

Replace derivatives by differences and march forward in steps of size $`h`$. A solver is judged on three things:

| Property | Question | Measured by |
|---|---|---|
| **Accuracy** | How fast does the error shrink as $`h \to 0`$? | order $`p`$: error $`\propto h^p`$ |
| **Stability** | Do small errors stay small? | stability region; for PDEs, $`r`$ or CFL limits |
| **Cost** | How many $`f`$-evaluations per step? | RK4 needs 4; multistep methods need about 1 |

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../../assets/figures/ch21-order-stability-dark.svg">
    <img alt="Left: log-log error versus step size for Euler (slope 1), improved Euler (slope 2) and RK4 (slope 4). Middle: absolute stability regions in the complex h-lambda plane: a small disk for Euler, a larger region for RK4. Right: explicit heat-equation scheme stays smooth for r = 0.45 but develops growing zig-zag oscillations for r = 0.55." src="../../assets/figures/ch21-order-stability-light.svg" width="100%">
  </picture>
</p>

<div class="lab" data-lab="timestep"></div>

## Map: picking a method

```mermaid
flowchart TD
    P["Problem"] --> O{"ODE or PDE?"}
    O -->|ODE| ST{"Stiff?<br/>(widely separated time scales)"}
    ST -->|no| RK["Explicit RK4 / adaptive RKF45<br/>(§21.1, 21.3)"]
    ST -->|no, f expensive| AB["Multistep: Adams–Bashforth +<br/>Adams–Moulton corrector (§21.2)"]
    ST -->|yes| IM["Implicit: backward Euler,<br/>BDF (§21.1)"]
    O -->|PDE| TY{"Type?"}
    TY -->|"elliptic (Laplace/Poisson)"| EL["5-point stencil + Gauss–Seidel / ADI<br/>(§21.4, 21.5)"]
    TY -->|"parabolic (heat)"| PA["Explicit (r ≤ ½) or<br/>Crank–Nicolson (§21.6)"]
    TY -->|"hyperbolic (wave)"| HY["Explicit scheme with<br/>CFL: ck/h ≤ 1 (§21.7)"]
```

## Section by section

| § | Idea | Key formula |
|---|---|---|
| 21.1 | **One-step methods**: Euler, improved Euler (Heun), RK4, RKF (adaptive), backward Euler | RK4: $`y_{n+1} = y_n + \frac{h}{6}(k_1 + 2k_2 + 2k_3 + k_4)`$ |
| 21.2 | **Multistep methods**: Adams–Bashforth (explicit), Adams–Moulton (implicit), predictor–corrector | reuse past slopes: one new $`f`$-evaluation per step |
| 21.3 | **Systems & higher-order ODEs**: RK for vectors, Runge–Kutta–Nyström | write $`y'' = f`$ as a first-order system |
| 21.4 | **Elliptic PDEs**: Laplace difference equation, Liebmann, ADI | $`u_{i+1,j} + u_{i-1,j} + u_{i,j+1} + u_{i,j-1} - 4u_{ij} = 0`$ |
| 21.5 | **Neumann & mixed problems, irregular boundaries** | ghost points for $`\partial u/\partial n`$ |
| 21.6 | **Parabolic PDEs**: explicit and Crank–Nicolson | stable explicit iff $`r = \frac{k}{h^2} \le \frac12`$ (with $`c = 1`$) |
| 21.7 | **Hyperbolic PDEs**: wave equation | stable iff $`r^* = \frac{ck}{h} \le 1`$ (CFL) |

<details class="walk" id="walk-euler" data-walk="ml/euler"><summary>Euler and Runge–Kutta: following a differential equation</summary></details>

### The classical RK4 step

```math
\begin{aligned}
k_1 &= f(x_n, y_n), & k_2 &= f\!\left(x_n + \tfrac h2,\ y_n + \tfrac h2 k_1\right),\\
k_3 &= f\!\left(x_n + \tfrac h2,\ y_n + \tfrac h2 k_2\right), & k_4 &= f(x_n + h,\ y_n + hk_3)
\end{aligned}
```

It is a weighted average of four slopes, and it matches the Taylor series up to $`h^4`$.

### Stiffness, in one example

For $`y' = -1000\,(y - \cos x)`$, explicit Euler needs $`h < 0.002`$ to stay stable, even though the solution itself varies slowly. Implicit methods remain stable for large $`h`$ at the price of solving an equation each step. Chemistry, circuits and control systems are often stiff.

### Why the explicit heat scheme has a speed limit

The scheme $`u_i^{n+1} = u_i^n + r(u_{i+1}^n - 2u_i^n + u_{i-1}^n)`$ multiplies the fastest grid mode by $`1 - 4r`$ each step. For $`r > \tfrac12`$ this factor is below $`-1`$, so the zig-zag mode flips sign and **grows** every step. That is the right-hand panel of the figure. Crank–Nicolson averages the explicit and implicit steps and is stable for any $`r`$.

## Worth stopping for

- **Diffusion-model samplers are ODE solvers.** Generating an image means integrating the *probability-flow ODE* from noise to data. DDIM is essentially a first-order step. EDM (Karras et al., 2022) uses **Heun's method** (§21.1), and DPM-Solver uses higher-order multistep methods. Fewer, smarter steps mean faster image generation ([Ch. 34](../part-h-math-for-ai/34-stochastic-processes-diffusion.md)).
- **Neural ODEs call adaptive RK solvers** (for example Dormand–Prince "dopri5", a later member of the family that RKF started) inside the forward pass, and backpropagate with the *adjoint method*.
- **A learning-rate limit is a stability limit.** Gradient descent is explicit Euler on $`\theta' = -\nabla L`$. On a quadratic with curvature $`\lambda`$ it is stable only if $`\eta\lambda < 2`$, which is the same kind of stability region as in the middle panel.
- **A naming coincidence:** the Adam optimiser stands for *adaptive moment estimation*. It has no relation to the Adams–Bashforth methods.

## Where you meet it

| Engineering | AI / computing |
|---|---|
| Orbit propagation, vehicle dynamics, circuit simulation (SPICE uses implicit methods) | Diffusion samplers (Euler, Heun, DPM-Solver), flow matching |
| CFD, weather and climate models (CFL-limited time steps) | Neural ODEs, physics simulators for robotics and RL |
| Heat treatment and electronics thermal simulation | PINNs and neural operators trained against FD/FEM data |

## Where people slip

- Halving $`h`$ only halves Euler's error. Use a higher-order method before you reach for tiny steps.
- A method can be **accurate yet unstable**. Check the stability region against your problem's eigenvalues $`h\lambda`$.
- Explicit PDE schemes: if you refine the space grid $`h`$ by 2, the heat scheme needs a time step $`k`$ that is 4× smaller ($`k \le h^2/2c^2`$).

## Run it

```python
import numpy as np
f = lambda t, y: -1000*(y - np.cos(t))      # stiff
for h in (0.0019, 0.0021):                  # explicit Euler: stable iff h < 0.002
    y = 0.0
    for n in range(500): y += h * f(n*h, y)
    print(h, y)                             # ≈ cos(t)  vs  blows up
```

```text
0.0019 0.5824964761271703
0.0021 -4.9698422158042595e+20
```

## In the book

- 21.1 Methods for First-Order ODEs
- 21.2 Multistep Methods
- 21.3 Methods for Systems and Higher Order ODEs
- 21.4 Methods for Elliptic PDEs
- 21.5 Neumann and Mixed Problems. Irregular Boundary
- 21.6 Methods for Parabolic PDEs
- 21.7 Method for Hyperbolic PDEs
