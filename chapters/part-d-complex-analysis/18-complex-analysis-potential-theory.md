---
title: "Complex Analysis and Potential Theory"
dek: "Electrostatics, steady heat and ideal fluid flow are one problem: find a harmonic function. Complex analysis does it with almost no effort."
ten: "Put a round stone in a smooth stream. The water parts, squeezes past the sides, where it runs faster, and closes behind. Now let the stone spin. On one side it drags the water along, on the other it holds it back. The water pushes more from the slow side, and the stone wants to move sideways. That is why a spinning football bends round the wall."
try: "Hold a spoon loosely by the handle and let its round back touch a stream from the tap. You would think the water pushes it away. It pulls it in."
mins: 10
quiz:
- q: "Can the hottest point of a plate with steady temperature be in the middle?"
  a: "Not if there is no heater there. A steady temperature is the average of its surroundings, so the hottest spot is on the edge."
- q: "Ideal flow around a cylinder gives no drag. Is the theory wrong?"
  a: "It leaves out friction. Lift comes out well, drag does not, and that puzzled people for 150 years."
- q: "A blind ant walks at random until it reaches the edge of a plate. How is that a heat problem?"
  a: "Start many ants at one point and average the temperatures where they arrive. That average is the temperature at the point."
src: [kreyszig, needham, wos, labelprop]
---

Follows Kreyszig sections 18.1–18.6. Read first: [Ch. 13](13-complex-numbers-functions.md), [Ch. 17](17-conformal-mapping.md).

## The idea

Many 2-D physical problems reduce to **Laplace's equation** $`\nabla^2\Phi = 0`$. If $`F(z) = \Phi + i\Psi`$ is analytic, then $`\Phi`$ and $`\Psi`$ are both harmonic and their level curves cross at right angles. One analytic function, the **complex potential**, gives you both families:

| Field | $`\Phi = \text{const}`$ (equipotentials) | $`\Psi = \text{const}`$ |
|---|---|---|
| Electrostatics | lines of equal voltage | electric field lines |
| Steady heat | isotherms | heat-flow lines |
| Ideal fluid | velocity potential | **streamlines** |

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../../assets/figures/ch18-potential-flow-dark.svg">
    <img alt="Left: streamlines and equipotential lines of ideal flow past a circular cylinder from the complex potential z + 1/z. Right: equipotentials and field lines of two opposite line charges from log((z-1)/(z+1))." src="../../assets/figures/ch18-potential-flow-light.svg" width="100%">
  </picture>
</p>

<div class="lab" data-lab="flow"></div>

## How it fits together

```mermaid
flowchart TD
    PDE["2-D Laplace problem<br/>∇²Φ = 0 + boundary values"] --> CP["Complex potential<br/>F(z) = Φ + iΨ"]
    CP --> ES["Electrostatics (§18.1)"]
    CP --> HT["Heat problems (§18.3)"]
    CP --> FF["Fluid flow (§18.4):<br/>velocity V = conj F′(z)"]
    PDE --> CM["Hard domain? Conformal map<br/>to a disk/half-plane (§18.2)"]
    CM --> PO["Disk: Poisson's integral<br/>formula (§18.5)"]
    PO --> GP["General properties (§18.6):<br/>mean value · max principle · uniqueness"]
```

## Section by section

| § | Idea | Key formula |
|---|---|---|
| 18.1 | **Electrostatic fields**: complex potential, equipotentials vs field lines | line charge: $`F = c\operatorname{Ln}z`$ |
| 18.2 | **Use of conformal mapping**: harmonic stays harmonic | $`\Phi^*(w) = \Phi(z(w))`$ solves the mapped problem |
| 18.3 | **Heat problems**: steady temperature is harmonic | isotherms $`T = \operatorname{Re}F`$ |
| 18.4 | **Fluid flow**: incompressible + irrotational ⇒ potential flow | cylinder: $`F = U\left(z + \frac{R^2}{z}\right)`$ |
| 18.5 | **Poisson's integral formula** (Dirichlet problem in a disk) | $`\Phi(r,\theta) = \frac{1}{2\pi}\int_0^{2\pi}\frac{(R^2 - r^2)\,\Phi(R,\alpha)}{R^2 - 2Rr\cos(\theta - \alpha) + r^2}\,d\alpha`$ |
| 18.6 | **General properties of harmonic functions** | mean value, maximum principle, uniqueness |

### Building flows from simple pieces

Because Laplace's equation is linear, complex potentials **add**:

| Complex potential $`F(z)`$ | Flow |
|---|---|
| $`Uz`$ | uniform stream |
| $`\frac{m}{2\pi}\operatorname{Ln}z`$ | source ($`m > 0`$) or sink |
| $`\frac{-i\Gamma}{2\pi}\operatorname{Ln}z`$ | vortex with circulation $`\Gamma`$ |
| $`U\left(z + \frac{R^2}{z}\right)`$ | flow around a cylinder of radius $`R`$ |
| cylinder + vortex | **lift**: Kutta–Joukowski $`L = \rho\,U\,\Gamma`$ per unit span |

### The three properties of harmonic functions

1. **Mean value property:** $`\Phi`$ at the centre of a circle equals its average around the circle.
2. **Maximum principle:** a non-constant harmonic function has no interior maximum or minimum. Extremes occur on the boundary.
3. **Uniqueness:** the Dirichlet problem (boundary values given) has at most one solution, because the difference of two solutions is harmonic and zero on the boundary, so it is zero everywhere.

## Worth stopping for

- **Random walks solve Laplace's equation.** Release a random walker at $`z_0`$. The probability that it first hits a given part of the boundary is a harmonic function of $`z_0`$, so $`\Phi(z_0)`$ is the *expected boundary value where the walker exits*. Monte Carlo "walk-on-spheres" solvers, now popular in graphics, use exactly this idea.
- **Label propagation is a harmonic function.** In graph semi-supervised learning, fix the labelled nodes (the boundary) and require every unlabelled node to equal the average of its neighbours (discrete Laplace). The resulting harmonic solution assigns soft labels to the whole graph.
- **Earnshaw's theorem:** you cannot hold a charge in stable equilibrium with static electric fields alone, because the potential has no interior minimum. Magnetic levitation needs tricks such as diamagnetism or feedback.
- **Lift comes from circulation.** A spinning ball curves (the Magnus effect) and a wing lifts because the flow around it carries circulation $`\Gamma`$.

## Where you meet it

| Engineering | AI / computing |
|---|---|
| Capacitor and cable design, field around conductors | Graph label propagation (harmonic functions on graphs) |
| Heat spreaders, steady-state thermal design | Monte Carlo PDE solvers (walk-on-spheres) |
| Airfoil lift, flow past obstacles, groundwater flow | Laplacian mesh smoothing, Poisson image blending |

## Where people slip

- Potential flow ignores viscosity, so it predicts **zero drag** (d'Alembert's paradox). Lift is captured, but drag needs boundary-layer theory.
- The fluid velocity is the **conjugate** of $`F'(z)`$: $`V = V_1 + iV_2 = \overline{F'(z)}`$.
- Conformal mapping only works in **2-D**. In 3-D, the only conformal maps are Möbius-type (Liouville's theorem on conformal maps).

## Run it

```python
import numpy as np
# Mean value property for the harmonic function Φ = Re(z³) = x³ − 3xy²
z0, r = 0.3 + 0.2j, 0.5
t = np.linspace(0, 2*np.pi, 10001)[:-1]
print(np.mean(((z0 + r*np.exp(1j*t))**3).real), (z0**3).real)   # equal
```

```text
-0.009000000000000011 -0.009000000000000005
```

## In the book

- 18.1 Electrostatic Fields
- 18.2 Use of Conformal Mapping. Modeling
- 18.3 Heat Problems
- 18.4 Fluid Flow
- 18.5 Poisson's Integral Formula for Potentials
- 18.6 General Properties of Harmonic Functions. Uniqueness Theorem for the Dirichlet Problem
