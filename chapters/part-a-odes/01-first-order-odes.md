---
title: "First-Order ODEs"
dek: "An ODE is a rule that gives the slope at every point. Solving it means finding the curves that follow that rule everywhere."
ten: "Imagine a field with an arrow painted on every spot of grass. The arrow tells you which way to walk from there. You start somewhere, look down, take a step along the arrow, look down again, and take the next step. The path you leave behind is the answer. If your steps are small, you follow the arrows well. If you take giant leaps, you miss the bends and end up in the wrong place."
try: "Pour a hot drink (ask first) and read a kitchen thermometer every two minutes. The first drop is big and the later ones get smaller, because the arrow for a drink that is nearly cool is nearly flat."
mins: 10
quiz:
- q: "You halve the step in Euler's method. What happens to the error, roughly?"
  a: "It halves too, because Euler is a first-order method. You did twice the work for one half of the error. Runge–Kutta (chapter 21) gets sixteen times better for the same doubling."
- q: "Why can two solution curves of $`y' = y - x`$ never cross?"
  a: "At the crossing point the rule would have to send one starting point down two different paths. Here $`f`$ and $`\\partial f/\\partial y`$ are continuous, so exactly one solution passes through each point."
- q: "What do the spread of a rumour and the sigmoid in a neural network have in common?"
  a: "The same equation, $`y' = y(1-y)`$. It grows fast in the middle, and slows down when nearly everybody has heard."
src: [kreyszig, mit1803, verhulst, resnet, neuralode]
---

Follows Kreyszig sections 1.1–1.7. Read first: derivatives and integrals.

## The idea

Most laws of nature say **how things change**, not what they are. Some examples: cooling coffee, a draining tank, a growing population, the charge on a capacitor. A first-order ODE

```math
y' = f(x, y)
```

turns each of these into one line of mathematics. The whole chapter rests on one picture: at every point $`(x, y)`$ you draw a short line with slope $`f(x,y)`$, and every solution is a curve that follows those lines.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../../assets/figures/ch01-direction-field-euler-dark.svg">
    <img alt="Left: direction field of y' = y - x with solution curves; the straight line y = x + 1 is the only solution that does not blow up. Right: Euler's method with step sizes 0.5, 0.25 and 0.1 approaching the exact curve e^x." src="../../assets/figures/ch01-direction-field-euler-light.svg" width="100%">
  </picture>
</p>

<div class="lab" data-lab="slopes"></div>

## How it fits together

```mermaid
flowchart LR
    A["Real-world change<br/>(rate = rule)"] --> B["Model: y′ = f(x, y)"]
    B --> C{"Can we solve it<br/>in closed form?"}
    C -->|separable| D["Separate & integrate"]
    C -->|exact| E["Find potential u(x,y) = c"]
    C -->|linear| F["Integrating factor e^∫p"]
    C -->|Bernoulli| G["Substitute u = y^(1−a)"]
    C -->|no| H["Direction field &<br/>Euler's method"]
    D & E & F & G & H --> I["Check: existence &<br/>uniqueness (§1.7)"]
```

## Section by section

| § | Idea | The one formula to remember |
|---|---|---|
| 1.1 | **Basic concepts & modeling**: order, general vs particular solution, initial value problem (IVP) | $`y' = ky \Rightarrow y = y_0 e^{kx}`$ (growth or decay) |
| 1.2 | **Direction fields & Euler's method**: the geometry of $`y' = f`$, and the first numerical method | $`y_{n+1} = y_n + h\,f(x_n, y_n)`$ |
| 1.3 | **Separable ODEs**: put every $`y`$ on one side and every $`x`$ on the other | $`\int g(y)\,dy = \int f(x)\,dx + c`$ |
| 1.4 | **Exact ODEs & integrating factors**: $`M\,dx + N\,dy = 0`$ is the differential of some $`u`$ | exact $`\iff \partial M/\partial y = \partial N/\partial x`$ |
| 1.5 | **Linear ODEs, Bernoulli, population dynamics** | $`y = e^{-h}\left(\int e^{h} r\,dx + c\right),\ h = \int p\,dx`$ |
| 1.6 | **Orthogonal trajectories**: curves that cross a family at right angles | replace $`y' = f`$ by $`y' = -1/f`$ |
| 1.7 | **Existence & uniqueness (Picard–Lindelöf)** | $`f`$ and $`\partial f/\partial y`$ continuous $`\Rightarrow`$ exactly one solution |

<details class="walk" id="walk-euler" data-walk="ml/euler"><summary>Euler and Runge–Kutta: following a differential equation</summary></details>

### The three equations you will meet everywhere

**Linear first-order ODE.** Multiply by the integrating factor $`e^{\int p\,dx}`$ and the left side becomes one derivative:

```math
y' + p(x)\,y = r(x) \quad\Longrightarrow\quad \left(e^{\int p\,dx}\, y\right)' = e^{\int p\,dx}\, r(x)
```

**Bernoulli equation.** $`y' + p y = g y^{a}`$ turns linear after the substitution $`u = y^{1-a}`$.

**Logistic (Verhulst) equation.** Growth that saturates at a carrying capacity:

```math
y' = Ay - By^2 \quad\Longrightarrow\quad y(t) = \frac{A/B}{1 + c\,e^{-At}}
```

### Which method should I use?

```mermaid
flowchart TD
    S(["y′ = f(x, y)"]) --> Q1{"Can you write it as<br/>g(y) dy = f(x) dx ?"}
    Q1 -->|yes| A1["Separable: integrate both sides"]
    Q1 -->|no| Q1b{"Is f a function of y/x only?"}
    Q1b -->|yes| A1b["Substitute u = y/x, then it separates"]
    Q1b -->|no| Q2{"Is it y′ + p(x)y = r(x) ?"}
    Q2 -->|yes| A2["Linear: integrating factor"]
    Q2 -->|no| Q3{"Is it y′ + py = g·yᵃ ?"}
    Q3 -->|yes| A3["Bernoulli: u = y^(1−a)"]
    Q3 -->|no| Q4{"M dx + N dy = 0 with<br/>∂M/∂y = ∂N/∂x ?"}
    Q4 -->|yes| A4["Exact: find u with u_x = M, u_y = N"]
    Q4 -->|"almost"| A5["Find integrating factor F(x) or F(y)"]
    Q4 -->|no| A6["Numerics: Euler → RK4 (Ch. 21)"]
```

## Classic models

| Model | ODE | Behaviour |
|---|---|---|
| Radioactive decay, drug clearance | $`y' = -ky`$ | half-life $`t_{1/2} = \ln 2 / k`$ |
| Newton's law of cooling | $`T' = -k\,(T - T_{\text{room}})`$ | exponential approach to room temperature |
| Torricelli's law (draining tank) | $`h' = -c\sqrt{h}`$ | empties in **finite** time |
| Mixing tank | $`y' = (\text{in}) - (\text{out})`$ | settles to an equilibrium concentration |
| RL circuit | $`L I' + R I = E(t)`$ | time constant $`L/R`$ |
| Logistic population | $`y' = Ay - By^2`$ | S-curve that settles at $`A/B`$ |

## Worth stopping for

- **The logistic curve is the sigmoid.** $`\sigma(t) = 1/(1+e^{-t})`$ solves $`\sigma' = \sigma(1-\sigma)`$. Logistic regression and the old neural-network activation function are a population model from 1838.
- **Euler's method *is* gradient descent.** Gradient descent $`\theta_{k+1} = \theta_k - \eta\nabla L(\theta_k)`$ is one Euler step of the *gradient flow* ODE $`\theta' = -\nabla L(\theta)`$, with the learning rate $`\eta`$ as the step size $`h`$.
- **A ResNet layer is an Euler step too.** $`x_{l+1} = x_l + f(x_l)`$ discretises $`x' = f(x)`$. That observation led to *Neural ODEs* (2018).
- **Uniqueness explains why the solution curves never cross.** If two of them met, the IVP starting at the meeting point would have two solutions, and §1.7 rules that out.

## Where you meet it

| Engineering | AI / computing |
|---|---|
| RC/RL circuits, heat loss, chemical kinetics, pharmacokinetics | Gradient flow, Neural ODEs, learning-rate warm-up as a damped system |
| Population and epidemic models (SIR starts here) | Exponential moving averages: $`m_t = \beta m_{t-1} + (1-\beta) g_t`$ is a discrete $`m' = -k(m-g)`$ |

## Where people slip

- When you divide by $`y`$ to separate variables, you can silently lose the solution $`y \equiv 0`$.
- Uniqueness can fail. $`y' = \sqrt{y}`$ with $`y(0) = 0`$ has the solution $`y = 0`$ and also $`y = x^2/4`$, because $`\partial f/\partial y`$ blows up at $`y=0`$.
- Euler's method is only **first-order** accurate: halving $`h`$ only halves the error. Use RK4 when accuracy matters (Ch. 21).

## Run it

```python
import numpy as np
f = lambda x, y: y - x                # the ODE y' = y - x
x, y, h = 0.0, 1.5, 0.1               # y(0) = 1.5
for _ in range(20):                   # Euler's method to x = 2
    y, x = y + h * f(x, y), x + h
exact = 2 + 1 + 0.5 * np.exp(2)       # y = x + 1 + 0.5 e^x
print(f"Euler: {y:.4f}  exact: {exact:.4f}")
```

```text
Euler: 6.3637  exact: 6.6945
```

## In the book

- 1.1 Basic Concepts. Modeling
- 1.2 Geometric Meaning of y′ = f(x, y). Direction Fields, Euler's Method
- 1.3 Separable ODEs. Modeling
- 1.4 Exact ODEs. Integrating Factors
- 1.5 Linear ODEs. Bernoulli Equation. Population Dynamics
- 1.6 Orthogonal Trajectories
- 1.7 Existence and Uniqueness of Solutions for Initial Value Problems
