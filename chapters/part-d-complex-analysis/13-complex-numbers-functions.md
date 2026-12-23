---
title: "Complex Numbers and Functions · Complex Differentiation"
dek: "$`e^{i\\pi} + 1 = 0`$ links five fundamental constants in one equation. It is also how every AC circuit, rotation and quantum state gets computed."
ten: "On the number line, times minus one means 'turn around and face the other way'. Then somebody asked: what if I only want to turn halfway, to the side? Do that twice and you face backwards. So there must be a number that, times itself, gives minus one. We call it i, and all it does is a quarter turn. With i, numbers fill a whole sheet of paper, and multiplying means turning and stretching."
try: "Stand up. Say 'times i' and make a quarter turn to the left. Say it four times. You face the front again, because i times i times i times i is 1."
mins: 11
quiz:
- q: "What does multiplying by $`1 + i`$ do to a picture?"
  a: "It turns it by 45° and makes it $`\\sqrt2 \\approx 1.41`$ times as large."
- q: "How many cube roots does 8 have?"
  a: "Three: 2 and two others at 120° and 240° on the circle with radius 2."
- q: "Why does a rotary position code give the same score at positions 5 and 8 as at 105 and 108?"
  a: "One turn is undone by the other, and only the difference $`m - n`$ is left. Both pairs are 3 apart."
src: [kreyszig, mit1804, needham, rope]
---

Follows Kreyszig sections 13.1–13.7. Read first: trigonometry, partial derivatives.

## The idea

A complex number $`z = x + iy`$ is a point in the plane that you can also **multiply**, and multiplying means rotating and scaling:

```math
z = r\,e^{i\theta} = r(\cos\theta + i\sin\theta), \qquad z_1 z_2 = r_1 r_2\, e^{i(\theta_1 + \theta_2)}
```

A complex function $`w = f(z)`$ maps the plane to itself. Requiring $`f`$ to be **differentiable in the complex sense** (*analytic*) is a strong condition, and it brings strong consequences: harmonic real and imaginary parts, angle-preserving maps ([Ch. 17](17-conformal-mapping.md)) and the integral theorems of the next chapters.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../../assets/figures/ch13-roots-domain-coloring-dark.svg">
    <img alt="Left: the six sixth roots of unity on the unit circle forming a hexagon; multiplication by omega rotates by 60 degrees. Right: domain colouring of a rational function, hue showing the argument, with zeros and poles visible as points where all colours meet." src="../../assets/figures/ch13-roots-domain-coloring-light.svg" width="100%">
  </picture>
</p>

<div class="lab" data-lab="turn"></div>

In a **domain colouring**, hue shows $`\arg f(z)`$. Around a **zero** the colours cycle once in one direction, around a **pole** they cycle the other way, and around a double zero they cycle twice.

## How it fits together

```mermaid
flowchart LR
    C["z = x + iy"] --> P["Polar form re^(iθ)<br/>powers & roots"]
    C --> F["Complex function<br/>w = f(z) = u + iv"]
    F --> D{"Complex derivative<br/>exists?"}
    D -->|"Cauchy–Riemann:<br/>uₓ = v_y, u_y = −vₓ"| A["Analytic function"]
    A --> H["u, v harmonic:<br/>∇²u = ∇²v = 0"]
    A --> EL["Elementary functions:<br/>eᶻ, sin z, cosh z, Ln z, zᶜ"]
    EL --> MV["Multi-valued:<br/>branches & principal values"]
```

## Section by section

| § | Idea | Key formula |
|---|---|---|
| 13.1 | **Complex numbers & the complex plane** | $`\bar z = x - iy`$, $`\ z\bar z = \vert z\vert^2`$ |
| 13.2 | **Polar form, powers, roots** | $`z^{1/n} = r^{1/n}\,e^{i(\theta + 2k\pi)/n}`$, $`k = 0..n-1`$ |
| 13.3 | **Derivative, analytic function** | $`f'(z) = \lim_{\Delta z\to 0}\frac{f(z+\Delta z) - f(z)}{\Delta z}`$ from **every** direction |
| 13.4 | **Cauchy–Riemann equations, Laplace's equation** | $`u_x = v_y,\ \ u_y = -v_x`$ |
| 13.5 | **Exponential function** | $`e^z = e^x(\cos y + i\sin y)`$, period $`2\pi i`$, never 0 |
| 13.6 | **Trig & hyperbolic functions, Euler's formula** | $`\cos z = \tfrac12(e^{iz} + e^{-iz})`$, $`\ \cos iy = \cosh y`$ |
| 13.7 | **Logarithm, general power, principal value** | $`\ln z = \ln\vert z\vert + i\arg z`$, $`\ z^c = e^{c\ln z}`$ |

### Cauchy–Riemann, derived in one line

Approach $`z`$ horizontally ($`\Delta z = \Delta x`$) and vertically ($`\Delta z = i\Delta y`$). The two limits must agree:

```math
f'(z) = u_x + i v_x = \frac{1}{i}(u_y + i v_y) = v_y - i u_y \;\;\Longrightarrow\;\; u_x = v_y,\quad u_y = -v_x
```

Differentiate again and add to get $`u_{xx} + u_{yy} = 0`$. **The real and imaginary parts of an analytic function are automatically harmonic**, which is why complex analysis solves 2-D potential problems ([Ch. 18](18-complex-analysis-potential-theory.md)).

### Things that surprise people

| Real-variable intuition | Complex reality |
|---|---|
| $`\vert\cos x\vert \le 1`$ | $`\cos(iy) = \cosh y \to \infty`$: complex sine and cosine are **unbounded** |
| $`e^x`$ is one-to-one | $`e^z`$ is periodic: $`e^{z + 2\pi i} = e^z`$ |
| $`\ln`$ has one value | $`\ln z`$ has infinitely many values, $`\operatorname{Ln}z + 2k\pi i`$ |
| Powers of imaginary numbers are imaginary | $`i^i = e^{i\ln i} = e^{-\pi/2} \approx 0.208`$, a **real** number (principal value) |
| $`\vert z\vert^2`$ is smooth, so it is "differentiable" | $`f(z) = \bar z`$ is differentiable **nowhere**: it fails Cauchy–Riemann |

## Worth stopping for

- **Rotations are multiplications.** Multiplying by $`e^{i\theta}`$ rotates by $`\theta`$. **RoPE**, the rotary positional embedding in most modern LLMs, treats pairs of query and key coordinates as complex numbers and multiplies them by $`e^{im\theta}`$ at position $`m`$. The attention score then depends only on $`m - n`$, because $`e^{im\theta}\,\overline{e^{in\theta}} = e^{i(m-n)\theta}`$ ([Ch. 31](../part-h-math-for-ai/31-neural-networks-transformers.md)).
- **Phasors make AC circuits algebraic.** With $`V = V_0 e^{i\omega t}`$, an inductor becomes the impedance $`i\omega L`$ and a capacitor becomes $`1/(i\omega C)`$. Ohm's law $`V = ZI`$ then works for the whole circuit.
- **Quantum amplitudes are complex.** Interference comes from adding complex numbers with different phases.
- **The Mandelbrot set** is just the iteration $`z \mapsto z^2 + c`$, using only this chapter's arithmetic.

## Where you meet it

| Engineering | AI / computing |
|---|---|
| AC circuit analysis, impedance, power factor | RoPE positional embeddings, complex-valued SSM eigenvalues |
| Control (poles in the $`s`$-plane), signal processing | FFT (built from roots of unity $`e^{-2\pi i k/N}`$) |
| 2-D potential flow, electrostatics | Quantum computing (unitary complex matrices) |

## Where people slip

- $`\arg z`$ is defined only up to $`2\pi`$. Use the principal value $`\operatorname{Arg} z \in (-\pi, \pi]`$ consistently.
- $`\operatorname{Ln}(z_1 z_2) \ne \operatorname{Ln}z_1 + \operatorname{Ln}z_2`$ in general, because of branch cuts.
- In code, `atan(y/x)` loses the quadrant. Use `atan2(y, x)` (or `np.angle`).

## Run it

```python
import numpy as np, cmath
print(cmath.exp(1j*np.pi) + 1)               # ≈ 0 (Euler's identity)
print((1j)**(1j))                            # 0.2078… real!
print(np.exp(2j*np.pi*np.arange(6)/6).round(3))   # 6th roots of unity
```

```text
1.2246467991473532e-16j
(0.20787957635076193+0j)
[ 1. +0.j     0.5+0.866j -0.5+0.866j -1. +0.j    -0.5-0.866j  0.5-0.866j]
```

## In the book

- 13.1 Complex Numbers and Their Geometric Representation
- 13.2 Polar Form of Complex Numbers. Powers and Roots
- 13.3 Derivative. Analytic Function
- 13.4 Cauchy–Riemann Equations. Laplace's Equation
- 13.5 Exponential Function
- 13.6 Trigonometric and Hyperbolic Functions. Euler's Formula
- 13.7 Logarithm. General Power. Principal Value
