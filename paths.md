---
title: Paths and bridges
dek: "You need not read thirty-six chapters in a row. Here is what leans on what, and seven ways through."
ten: "A big book looks like a wall. But it is more like a town: there are many ways through it, and you may choose by what you want to see. Some houses you have to pass, because the others lean on them. Matrices are such a house. Nearly every path in this guide goes by there."
try: "Think of something you can do well, such as riding a bicycle. Write on small papers what you had to learn first, and lay them in order with arrows. Now you have drawn the same kind of map."
---

## What leans on what

An arrow means: read this first, and the next one gets easier.

```mermaid
flowchart LR
    A["How things change<br/>chapters 1–6"] --> C["Waves and heat<br/>chapters 11–12"]
    B["Tables and fields<br/>chapters 7–10"] --> C
    B --> D["Numbers that turn<br/>chapters 13–18"]
    A --> E["Answers from a computer<br/>chapters 19–21"]
    B --> E
    B --> F["The best choice<br/>chapters 22–23"]
    G["Chance and evidence<br/>chapters 24–25"]
    C --> H["The mathematics of AI<br/>chapters 26–36"]
    D --> H
    E --> H
    F --> H
    G --> H
```

## The same idea, twice

Engineers knew most of the mathematics of AI long before there were neural networks. These are the clearest cases. On the left is the old idea, on the right where it comes back.

```mermaid
flowchart LR
    c1["1 · Euler's method"] --> a27["27 · gradient descent"]
    c2["2 · a damped swing"] --> a27b["27 · momentum"]
    c8["8 · eigenvalues"] --> a30["30 · PCA and LoRA"]
    c11["11 · Fourier series"] --> a31["31 · positions in a sentence"]
    c12["12 · spreading heat"] --> a34["34 · diffusion models"]
    c19["19 · floating point"] --> a32["32 · numbers with 8 and 4 bits"]
    c21["21 · Runge and Kutta"] --> a34b["34 · samplers for diffusion"]
    c23["23 · shortest paths"] --> a35["35 · planning and reward"]
    c25["25 · confidence intervals"] --> a36["36 · honest tests of agents"]
```

## Seven paths

{% assign ch = "" | split: "" %}{% for g in site.data.nav %}{% if g.line > 0 %}{% for p in g.pages %}{% assign ch = ch | push: p %}{% endfor %}{% endif %}{% endfor %}
<div class="paths">
{%- assign P = "I want to understand transformers from end to end|7 8 9 26 28 31 13|Chapter 13 comes last, because rotary positions are its turning arrows.;I want to make models smaller and faster|19 20 7 30 32 33|Number formats first, then low rank, then what the hardware makes of it.;I want to understand how pictures come out of noise|1 12 21 24 29 34|Heat, step size and chance. In chapter 34 they meet.;I want to build agents that plan|23 24 25 28 35 36|Shortest paths, then chance, then reward, and at the end, how a chain of steps goes wrong.;I want to know why training works or fails|1 2 4 22 26 27|A swing with friction, a valley, and the slope of a billion screws.;I want the classic core of engineering|1 2 6 7 9 10 11 12 19 21|The ten chapters that most first courses contain.;I work with signals|2 6 11 13 16|Ringing, transforms, spectra, and poles." | split: ";" %}
{%- for x in P %}{% assign f = x | split: "|" %}{% assign ns = f[1] | split: " " %}
<section><h3>{{ f[0] }}</h3><p>{{ f[2] }}</p><ol>{% for n in ns %}{% assign i = n | minus: 1 %}{% for g in site.data.nav %}{% if g.line > 0 %}{% for p in g.pages %}{% if p.n == ch[i].n %}<li class="l-{{ g.line }}"><a href="{{ p.url | relative_url }}.html"><b>{{ p.n }}</b>{{ p.title }}</a></li>{% endif %}{% endfor %}{% endif %}{% endfor %}{% endfor %}</ol></section>
{%- endfor %}
</div>
