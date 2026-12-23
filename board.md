---
title: The Formula Board
dek: "Sixty-four formulas, each one drawn in thread by the formula itself. Tap a tile to see what it says in plain words."
wide: true
bodyclass: is-board no-terms
scripts: [/assets/js/board.js]
ten: "A formula is a very short way of giving orders. These pictures were not made by a painter. Each one was made by a computer that read the formula and tied the thread where the formula said. If you change one sign, the picture changes too. So when you look at a tile, you are looking at the formula with its clothes off: here a circle, there a wave, there a net that catches the truth nineteen times out of twenty."
try: "Hammer 24 small nails in a circle, or prick 24 holes in a paper plate, and number them. Tie nail 1 to nail 2, nail 2 to nail 4, nail 3 to nail 6, and so on, always to the double. After 24 you start counting from 1 again. A heart appears, and you only used straight lines."
---
<div class="bwrap wide">
<div id="board">
{%- for g in site.data.nav %}{% if g.line > 0 %}
<section class="l-{{ g.line }}"><h2>{{ g.part }}</h2><div class="bg">
{%- for t in site.data.board %}{% if t.l == g.line %}<button type="button" class="l-{{ t.l }}" data-tile="{{ t.id }}" aria-pressed="false"><span>{{ t.n }}</span></button>{% endif %}{% endfor -%}
</div></section>
{%- endif %}{% endfor %}
</div>
<aside id="bcard" aria-live="polite"><button class="bx" type="button" aria-label="Close">Close</button><div class="bd"></div>
{%- for t in site.data.board %}<div class="bc" id="f-{{ t.id }}"><h3>{{ t.n }}</h3><div class="bt tex">\[{{ t.x }}\]</div><p class="bw">{{ t.w }}</p><p><b>What the thread shows</b> {{ t.d }}</p><p><b>Where you meet it</b> {{ t.m }}</p><p><a href="{{ t.u | relative_url }}.html">Read chapter {{ t.c }}</a></p></div>{% endfor %}
<div class="bq"><button class="bp" type="button">Before</button><button class="bn" type="button">Next</button></div></aside>
</div>

The drawings simplify: they show the shape of an idea, not a measurement. The random ones, such as the walks and the running averages, start from fixed dice, so that they look the same for everybody.
