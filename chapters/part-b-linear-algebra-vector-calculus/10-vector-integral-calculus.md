---
title: "Vector Integral Calculus · Integral Theorems"
dek: "Green, Gauss and Stokes are one theorem: what happens inside a region equals what crosses its boundary."
ten: "You want to know how many people are in a hall. You could count heads. Or you could stand at the doors and count who goes in and who goes out. Both ways must agree. This chapter says that many big sums work like that: what happens inside can be read off at the edge. With that trick you can even measure the size of a lake by walking once around it."
try: "Draw a blob on squared paper. Count the squares inside. Then use the lab above with the same corners, and compare."
mins: 12
quiz:
- q: "Why do the arrows inside the grid disappear from the sum?"
  a: "Every inner edge belongs to two cells. One walks along it upwards, the other downwards, and the two cancel. Only the outer edges are left."
- q: "A field has zero curl everywhere except at one missing point. Can a loop around that point give something other than zero?"
  a: "Yes, $`2\\pi`$ in the famous example. The hole breaks the rule, because the inside of the loop is no longer complete."
- q: "What is Green's theorem in one dimension?"
  a: "$`\\int_a^b f'(x)\\,dx = f(b) - f(a)`$. The edge of an interval is its two end points."
src: [kreyszig, schey, planimeter, realnvp]
---

Follows Kreyszig sections 10.1–10.9. Read first: [Ch. 9](09-vector-differential-calculus.md), double integrals.

## The idea

The Fundamental Theorem of Calculus, $`\int_a^b f'(x)\,dx = f(b) - f(a)`$, says the total change inside an interval is set by its two endpoints. This chapter lifts that idea to curves, surfaces and solids:

```math
\underbrace{\int_{\Omega} d\omega}_{\text{inside}} \;=\; \underbrace{\oint_{\partial\Omega} \omega}_{\text{boundary}} \qquad\text{(generalized Stokes theorem)}
```

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../../assets/figures/ch10-why-green-works-dark.svg">
    <img alt="Left: a 3x3 grid of small squares, each with counter-clockwise circulation arrows; inner edges carry opposite arrows that cancel, leaving only the boundary. Right: three different paths from A to B in a gradient field, all giving the same line integral." src="../../assets/figures/ch10-why-green-works-light.svg" width="96%">
  </picture>
</p>

<div class="lab" data-lab="planimeter"></div>

## Map: one theorem, four faces

```mermaid
flowchart TD
    FTC["Fundamental theorem of calculus<br/>∫ₐᵇ f′ dx = f(b) − f(a)"] --> GR["Gradient theorem (§10.2)<br/>∫_C ∇f · dr = f(B) − f(A)"]
    FTC --> GT["Green (§10.4), in the plane<br/>∬ (∂F₂/∂x − ∂F₁/∂y) dA = ∮ F · dr"]
    GT --> ST["Stokes (§10.9), on a surface<br/>∬ (curl F) · n dA = ∮ F · dr"]
    GT --> DV["Gauss divergence (§10.7), in a solid<br/>∭ div F dV = ∯ F · n dA"]
    ST & DV --> GS["Generalized Stokes<br/>∫_Ω dω = ∮_∂Ω ω"]
```

## Section by section

| § | Idea | Key formula |
|---|---|---|
| 10.1 | **Line integrals**: work along a path | $`\int_C \mathbf{F}\cdot d\mathbf{r} = \int_a^b \mathbf{F}(\mathbf{r}(t))\cdot\mathbf{r}'(t)\,dt`$ |
| 10.2 | **Path independence** | $`\mathbf{F} = \nabla f \iff \oint\mathbf{F}\cdot d\mathbf{r} = 0 \iff \operatorname{curl}\mathbf{F} = \mathbf{0}`$ (simply connected) |
| 10.3 | **Double integrals, change of variables** | $`dx\,dy = \left\vert\frac{\partial(x,y)}{\partial(u,v)}\right\vert du\,dv`$, polar: $`r\,dr\,d\theta`$ |
| 10.4 | **Green's theorem in the plane** | area $`= \tfrac12\oint (x\,dy - y\,dx)`$ |
| 10.5 | **Surfaces**: parametric $`\mathbf{r}(u,v)`$, normal vector | $`\mathbf{N} = \mathbf{r}_u \times \mathbf{r}_v`$ |
| 10.6 | **Surface integrals, flux, orientation** | $`\iint_S \mathbf{F}\cdot\mathbf{n}\,dA = \iint_R \mathbf{F}(\mathbf{r})\cdot\mathbf{N}\,du\,dv`$ |
| 10.7 | **Triple integrals, divergence theorem of Gauss** | $`\iiint_T \operatorname{div}\mathbf{F}\,dV = \iint_S \mathbf{F}\cdot\mathbf{n}\,dA`$ |
| 10.8 | **Applications**: continuity equation, heat equation, Green's identities, uniqueness | $`\frac{\partial\rho}{\partial t} + \operatorname{div}(\rho\mathbf{v}) = 0`$ |
| 10.9 | **Stokes's theorem** | $`\iint_S (\operatorname{curl}\mathbf{F})\cdot\mathbf{n}\,dA = \oint_C \mathbf{F}\cdot\mathbf{r}'\,ds`$ |

### Why the theorems are true, in one picture

Cut the region into tiny cells. For each cell, the circulation (or outflow) around its edge equals curl (or div) times its area (or volume). Add up all the cells. **Every interior edge is traversed twice in opposite directions and cancels**, so only the outer boundary is left. The left panel of the figure shows this cancellation.

### Choosing the right theorem

```mermaid
flowchart LR
    Q{"What are you integrating?"} -->|"work along a closed plane curve"| G["Green: turn it into a double integral"]
    Q -->|"work along a closed space curve"| S["Stokes: flux of the curl through any capping surface"]
    Q -->|"flux out of a closed surface"| D["Gauss: volume integral of the div"]
    Q -->|"work from A to B, curl F = 0"| P["Find potential f: answer f(B) − f(A)"]
```

## Worth stopping for

- **The shoelace formula is Green's theorem.** The area of a polygon with vertices $`(x_i, y_i)`$ is $`\tfrac12\left\vert\sum (x_i y_{i+1} - x_{i+1}y_i)\right\vert`$. GIS software, CAD tools and computer graphics use it constantly. Mechanical **planimeters** measure area by tracing only the boundary, for the same reason.
- **The divergence theorem gives conservation laws.** "Rate of change inside = flux through the wall" yields the continuity equation, the heat equation ([Ch. 12](../part-c-fourier-pdes/12-partial-differential-equations.md)) and Gauss's law $`\oint \mathbf{E}\cdot\mathbf{n}\,dA = Q/\varepsilon_0`$.
- **The Jacobian in a change of variables drives normalizing flows.** Generative models such as RealNVP and Glow compute exact likelihoods with $`p_X(\mathbf{x}) = p_Z(\mathbf{z})\,\left\vert\det \partial\mathbf{z}/\partial\mathbf{x}\right\vert`$, which is the $`dx\,dy`$ rule from §10.3 applied to densities.
- **A Möbius strip has no consistent normal**, so flux through it is undefined. Orientation matters.

## Where you meet it

| Engineering | AI / computing |
|---|---|
| Maxwell's equations in integral form | Normalizing flows (change of variables + Jacobian determinants) |
| Fluid mass and momentum balances, CFD finite-volume schemes | Polygon area / winding numbers in graphics and mapping |
| Heat flux through walls, Ampère's circuital law | Conservation-aware physics-informed neural networks (PINNs) |

## Where people slip

- Path independence requires a **simply connected** domain. The field $`\mathbf{F} = \frac{(-y, x)}{x^2+y^2}`$ has zero curl everywhere it is defined, yet its circulation around the origin is $`2\pi`$.
- Orientation: Green and Stokes use a **counter-clockwise** boundary (region on your left), and Gauss uses the **outward** normal.
- Do not forget the Jacobian factor when changing variables, such as the $`r`$ in $`r\,dr\,d\theta`$.

## Run it

```python
import numpy as np
# Shoelace (Green's theorem) area of a polygon
x = np.array([0, 4, 4, 0]); y = np.array([0, 0, 3, 3])
print(0.5 * abs(np.dot(x, np.roll(y, -1)) - np.dot(y, np.roll(x, -1))))   # 12.0
```

```text
12.0
```

## In the book

- 10.1 Line Integrals
- 10.2 Path Independence of Line Integrals
- 10.3 Calculus Review: Double Integrals
- 10.4 Green's Theorem in the Plane
- 10.5 Surfaces for Surface Integrals
- 10.6 Surface Integrals
- 10.7 Triple Integrals. Divergence Theorem of Gauss
- 10.8 Further Applications of the Divergence Theorem
- 10.9 Stokes's Theorem
