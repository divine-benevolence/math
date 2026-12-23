---
title: The mathematics of engineers and of AI
permalink: /
wide: true
bodyclass: is-home no-terms
scripts: [/assets/js/home.js]
---
<section class="ho wide">
<div class="ho-t">
<h1>It all hangs on one string</h1>
<p>Pull it and let go. To say what it does you need change, tables, waves and a computer. To let a machine learn it, you need the same things again. This guide teaches both at once.</p>
</div>
<div id="string"><noscript><p style="padding:2rem">The string needs JavaScript. The rest of the guide reads fine without it.</p></noscript></div>
</section>
<div class="go2 wide"><a href="big_picture.html">Follow the string through eighteen pictures</a><a class="q" href="board.html">64 formulas, drawn in thread</a><a class="q" href="paths.html">Pick a path</a></div>

<div class="idx wide">
{%- for g in site.data.nav %}{% if g.line > 0 or g.part == 'Reference' %}
<section class="l-{{ g.line }}"><h2>{{ g.part }}</h2><ul>
{%- for p in g.pages %}{% if g.line == 0 and p.n == nil %}{% continue %}{% endif %}<li><a href="{{ p.url | remove_first: '/' }}.html"><b>{{ p.n }}</b><span>{{ p.title }}</span>{% if p.tease %}<em>{{ p.tease }}</em>{% endif %}</a></li>{% endfor -%}
</ul></section>
{%- endif %}{% endfor %}
</div>

## What you can rely on

The chapters follow the order of Erwin Kreyszig's *Advanced Engineering Mathematics*, tenth edition, in our own words. Each chapter names the sections of the book where you find the proofs and the exercises. The last part goes beyond the book, into the mathematics behind today's AI. This guide wants to give you a feeling for the subject. It does not replace the book.

The 36 Python examples were run, and what you see under them is what they printed. The charts come from [scripts in the repository](https://github.com/divine-benevolence/math/tree/main/scripts), and the labs calculate while you play. A lab that simplifies says so.

## Where to begin

You need school algebra and a little patience. Start with [the Big Picture](./big_picture.md): it needs no formulas. After that go in order, or take one of the [paths](./paths.md). If you are here because of AI, begin with [matrices](./chapters/part-b-linear-algebra-vector-calculus/07-linear-algebra-matrices-systems.md), then [eigenvalues](./chapters/part-b-linear-algebra-vector-calculus/08-eigenvalue-problems.md), and jump to [the chain rule on a computer](./chapters/part-h-math-for-ai/26-matrix-calculus-autodiff.md). All [the labs](./labs.md) are also in one place.

This guide has neighbours. For numbers with few bits see [Quantization](https://divine-benevolence.github.io/quantization/), for learning by trial [Reinforcement Learning](https://divine-benevolence.github.io/reinforcement-learning/), and for making models answer fast [Inference](https://divine-benevolence.github.io/inference/).
