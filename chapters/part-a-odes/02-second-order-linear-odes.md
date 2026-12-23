---
title: "Second-Order Linear ODEs"
dek: "Springs, swings, circuits and suspension bridges all obey one equation. Learn it once and you can read every one of them."
ten: "A swing always takes about the same time to go there and back, whoever sits on it. If you push at just that rhythm, tiny pushes make it go very high. If you push at the wrong moments, your pushes fight the swing and nothing much happens. Air and creaky hinges steal a little each time, so without pushes the swing slowly stops. Springs, car wheels and radios all behave like that swing."
try: "Tie a key to a string and let it swing. Move your hand a tiny bit left and right, slowly, then faster. Find the one speed that makes the key go wild."
mins: 12
quiz:
- q: "A door closer lets the door slam and bounce. More damping or less?"
  a: "More, up to the critical amount $`c^2 = 4mk`$. That gives the fastest closing with no bounce. Beyond that the door only gets slower."
- q: "You drive an undamped spring exactly at its own frequency. What does the response look like?"
  a: "$`t \\sin \\omega_0 t`$: a wave whose height grows in a straight line for ever. Real things have some damping, or they break first."
- q: "Your trial solution for $`y'' + y = \\cos x`$ is $`K\\cos x + M\\sin x`$ and it gives $`0 = \\cos x`$. What now?"
  a: "Both terms already solve the equation without a force. Multiply the guess by $`x`$. The answer is $`\\tfrac12 x \\sin x`$."
src: [kreyszig, mit1803, tacoma, polyak]
---

Follows Kreyszig sections 2.1–2.10. Read first: [Ch. 1](01-first-order-odes.md), complex numbers ($`e^{i\theta}`$).

## The idea

Newton's law $`F = ma`$ involves acceleration, a **second** derivative. So does almost everything that oscillates. The workhorse of this chapter is

```math
y'' + p(x)\,y' + q(x)\,y = r(x)
```

and the whole theory rests on one fact: **linear ⟹ superposition**. Solutions of the homogeneous equation ($`r = 0`$) form a 2-dimensional vector space. Find two independent ones and you have them all. Then

```math
\boxed{\;y = \underbrace{c_1 y_1 + c_2 y_2}_{y_h:\ \text{homogeneous}} + \underbrace{y_p}_{\text{any one particular solution}}\;}
```

<div class="lab" data-lab="spring"></div>

## How it fits together

```mermaid
flowchart LR
    ODE["y″ + ay′ + by = r(x)"] --> H["Homogeneous part<br/>r = 0"]
    ODE --> P["Particular solution y_p"]
    H --> CH["Characteristic eq.<br/>λ² + aλ + b = 0"]
    CH --> R1["Two real roots<br/>e^(λ₁x), e^(λ₂x)"]
    CH --> R2["Double root<br/>e^(λx), x·e^(λx)"]
    CH --> R3["Complex λ = α ± iω<br/>e^(αx)cos ωx, e^(αx)sin ωx"]
    P --> UC["Undetermined coefficients<br/>(r is exp/poly/sin/cos)"]
    P --> VP["Variation of parameters<br/>(any r)"]
    R1 & R2 & R3 --> G["y = y_h + y_p"]
    UC & VP --> G
    G --> IVP["Fit y(x₀), y′(x₀)"]
```

## Section by section

| § | Idea | Key formula |
|---|---|---|
| 2.1 | **Homogeneous linear ODEs**: superposition, basis, reduction of order | $`y_2 = y_1 \int \frac{e^{-\int p\,dx}}{y_1^2}\,dx`$ |
| 2.2 | **Constant coefficients**: try $`y = e^{\lambda x}`$ | $`\lambda^2 + a\lambda + b = 0`$ |
| 2.3 | **Differential operators**: $`D = d/dx`$, so the ODE is $`P(D)\,y = 0`$ | $`(D - \lambda_1)(D - \lambda_2)\,y = 0`$ |
| 2.4 | **Free oscillations** of a mass–spring system | $`my'' + cy' + ky = 0,\ \ \omega_0 = \sqrt{k/m}`$ |
| 2.5 | **Euler–Cauchy equation**: try $`y = x^m`$ | $`m^2 + (a-1)m + b = 0`$ |
| 2.6 | **Existence, uniqueness, Wronskian** | $`W = y_1 y_2' - y_2 y_1' \neq 0 \iff`$ independent |
| 2.7 | **Nonhomogeneous ODEs**: undetermined coefficients | $`r = k e^{\gamma x} \Rightarrow y_p = C e^{\gamma x}`$, etc. |
| 2.8 | **Forced oscillations, resonance, beats** | amplitude peaks near $`\omega \approx \omega_0`$ |
| 2.9 | **Electric circuits (RLC)** | $`LI'' + RI' + I/C = E'(t)`$ |
| 2.10 | **Variation of parameters** | $`y_p = -y_1\int \frac{y_2 r}{W}dx + y_2 \int \frac{y_1 r}{W}dx`$ |

### The three cases of $`\lambda^2 + a\lambda + b = 0`$

| Discriminant $`a^2 - 4b`$ | Roots | Basis of solutions | Physical meaning |
|---|---|---|---|
| $`> 0`$ | real $`\lambda_1 \ne \lambda_2`$ | $`e^{\lambda_1 x},\ e^{\lambda_2 x}`$ | **overdamped**: slow creep back to rest |
| $`= 0`$ | double $`\lambda = -a/2`$ | $`e^{\lambda x},\ x e^{\lambda x}`$ | **critically damped**: fastest return with no overshoot |
| $`< 0`$ | $`-a/2 \pm i\omega`$ | $`e^{-ax/2}\cos\omega x,\ e^{-ax/2}\sin\omega x`$ | **underdamped**: rings, and the ringing decays |

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../../assets/figures/ch02-damping-resonance-dark.svg">
    <img alt="Left: underdamped, critically damped and overdamped free responses. Right: amplitude response versus driving frequency for four damping values, peaking sharply near the natural frequency when damping is small." src="../../assets/figures/ch02-damping-resonance-light.svg" width="100%">
  </picture>
</p>

### Undetermined coefficients: a guessing table

| If $`r(x)`$ contains… | …guess $`y_p`$ = |
|---|---|
| $`k e^{\gamma x}`$ | $`C e^{\gamma x}`$ |
| $`k x^n`$ | $`K_n x^n + \dots + K_1 x + K_0`$ |
| $`k\cos\omega x`$ or $`k\sin\omega x`$ | $`K\cos\omega x + M\sin\omega x`$ |
| $`k e^{\alpha x}\cos\omega x`$ | $`e^{\alpha x}(K\cos\omega x + M\sin\omega x)`$ |

**Modification rule:** if your guess already solves the homogeneous ODE, multiply it by $`x`$, or by $`x^2`$ for a double root. **Sum rule:** if $`r`$ is a sum of such terms, add the guesses.

### One equation, two worlds

| Mechanical | $`m\,y'' + c\,y' + k\,y = F(t)`$ | Electrical (RLC) | $`L\,I'' + R\,I' + \tfrac{1}{C}I = E'(t)`$ |
|---|---|---|---|
| mass $`m`$ | inertia | inductance $`L`$ | inertia of current |
| damping $`c`$ | friction | resistance $`R`$ | dissipation |
| spring $`k`$ | stiffness | $`1/C`$ (inverse capacitance) | stores energy |
| force $`F(t)`$ | driver | $`E'(t)`$ | driver |

## Worth stopping for

- **Euler's formula makes oscillation automatic.** Complex roots $`\alpha \pm i\omega`$ give $`e^{(\alpha + i\omega)x} = e^{\alpha x}(\cos\omega x + i\sin\omega x)`$, which is growth or decay multiplied by rotation.
- **Resonance with no damping grows without bound.** If $`c = 0`$ and you drive at exactly $`\omega_0`$, then $`y_p = \frac{F_0}{2m\omega_0}\, t\sin\omega_0 t`$, and the factor $`t`$ grows forever. Driving *near* $`\omega_0`$ instead gives **beats**.
- **Momentum in deep learning is a damped spring.** Heavy-ball momentum discretises $`\theta'' + \gamma\theta' + \nabla L(\theta) = 0`$. Too little friction (momentum near 1) gives overshoot and ringing. Too much gives a slow crawl. *Critical damping* is the sweet spot, and that is the intuition behind tuning $`\beta`$.
- **Myth check:** the 1940 Tacoma Narrows collapse is often blamed on simple resonance. Engineers attribute it to *aeroelastic flutter*, a self-excited oscillation, which is a richer phenomenon than this chapter's model.

## Where you meet it

| Engineering | AI / computing |
|---|---|
| Car suspensions, building seismic isolators, MEMS accelerometers | Momentum / Nesterov optimisers as damped oscillators |
| RLC filters, radio tuning (resonance selects a station) | PID controllers for robots and autoscalers (critical damping = fastest settling) |
| Shock absorbers designed near critical damping | Second-order learning-rate warm-up and EMA dynamics |

## Where people slip

- Forgetting the **modification rule** gives you $`0 = r(x)`$ and a contradiction.
- Apply initial conditions to the **full** solution $`y_h + y_p`$, not to $`y_h`$ alone.
- $`W = 0`$ at one point means $`W \equiv 0`$ on the interval (Abel's formula), and the two functions are dependent.

## Run it

```python
import numpy as np
m, c, k = 1.0, 0.4, 1.0
disc = c**2 - 4*m*k
kind = "over" if disc > 0 else "critically " if disc == 0 else "under"
lam = np.roots([m, c, k])
print(f"{kind}damped, roots = {lam}")      # complex pair → rings while decaying
```

```text
underdamped, roots = [-0.2+0.9797959j -0.2-0.9797959j]
```

## In the book

- 2.1 Homogeneous Linear ODEs of Second Order
- 2.2 Homogeneous Linear ODEs with Constant Coefficients
- 2.3 Differential Operators
- 2.4 Modeling of Free Oscillations of a Mass–Spring System
- 2.5 Euler–Cauchy Equations
- 2.6 Existence and Uniqueness of Solutions. Wronskian
- 2.7 Nonhomogeneous ODEs
- 2.8 Modeling: Forced Oscillations. Resonance
- 2.9 Modeling: Electric Circuits
- 2.10 Solution by Variation of Parameters
