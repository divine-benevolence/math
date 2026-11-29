/* Engineering Math — page behaviour.
 *
 * The chapters are written for GitHub's own renderer: inline math as $`...`$,
 * display math as ```math fences and diagrams as ```mermaid fences. Jekyll passes
 * all three through as literal code, so this script turns them back into math and
 * diagrams on the page. MathJax and Mermaid are only fetched on pages that use them.
 */
(function () {
  'use strict';

  var MATHJAX = 'https://cdn.jsdelivr.net/npm/mathjax@3.2.2/es5/tex-svg.js';
  var MERMAID = 'https://cdn.jsdelivr.net/npm/mermaid@11.4.1/dist/mermaid.esm.min.mjs';

  var prose = document.querySelector('.prose');

  /* ── inline math: a <code> with a "$" on each side ── */
  function convertInlineMath(root) {
    var found = 0;
    root.querySelectorAll('code').forEach(function (code) {
      if (code.closest('pre')) return;
      var before = code.previousSibling, after = code.nextSibling;
      if (!before || !after || before.nodeType !== 3 || after.nodeType !== 3) return;
      if (before.data.slice(-1) !== '$' || after.data.charAt(0) !== '$') return;
      before.data = before.data.slice(0, -1);
      after.data = after.data.slice(1);
      var span = document.createElement('span');
      span.className = 'tex math-inline';
      span.textContent = '\\(' + code.textContent + '\\)';
      code.replaceWith(span);
      found++;
    });
    return found;
  }

  /* ── fenced blocks: kramdown wraps them as div.language-xxx > … > pre > code ── */
  function fenced(root, lang) {
    return Array.prototype.slice.call(
      root.querySelectorAll('div.language-' + lang + ', pre > code.language-' + lang)
    ).map(function (n) { return n.tagName === 'CODE' ? n.parentNode : n; });
  }

  function convertDisplayMath(root) {
    var blocks = fenced(root, 'math');
    blocks.forEach(function (block) {
      var div = document.createElement('div');
      div.className = 'tex math-display';
      div.textContent = '\\[' + block.textContent.trim() + '\\]';
      block.replaceWith(div);
    });
    return blocks.length;
  }

  function convertMermaid(root) {
    var blocks = fenced(root, 'mermaid');
    blocks.forEach(function (block) {
      var fig = document.createElement('div');
      fig.className = 'diagram';
      var pre = document.createElement('pre');
      pre.className = 'mermaid';
      pre.textContent = block.textContent.trim();
      fig.appendChild(pre);
      block.replaceWith(fig);
    });
    return blocks.length;
  }

  /* ── wide tables scroll inside their own box instead of widening the page ── */
  function wrapTables(root) {
    root.querySelectorAll('table').forEach(function (t) {
      if (t.parentNode.classList.contains('table-wrap')) return;
      var w = document.createElement('div');
      w.className = 'table-wrap';
      t.parentNode.insertBefore(w, t);
      w.appendChild(t);
    });
  }

  /* MathJax 3 cannot line-break, so an inline formula wider than its column
     becomes a scrollable line of its own instead of pushing the page sideways. */
  function markWideMath() {
    document.querySelectorAll('.math-inline').forEach(function (m) {
      m.classList.remove('math-wide');
      var box = m.parentElement;
      while (box && getComputedStyle(box).display === 'inline') box = box.parentElement;
      if (box && m.getBoundingClientRect().width > box.clientWidth) m.classList.add('math-wide');
    });
  }
  var wideTimer;
  window.addEventListener('resize', function () {
    clearTimeout(wideTimer);
    wideTimer = setTimeout(markWideMath, 150);
  });

  function loadMathJax() {
    window.MathJax = {
      tex: {
        inlineMath: [['\\(', '\\)']],
        displayMath: [['\\[', '\\]']],
        processEscapes: false,
        tags: 'none'
      },
      /* only the spans built above are typeset; prose that happens to contain
         a backslash-paren is left alone */
      options: { ignoreHtmlClass: 'no-tex', processHtmlClass: 'tex' },
      svg: { fontCache: 'global' },
      startup: {
        pageReady: function () {
          return window.MathJax.startup.defaultPageReady().then(markWideMath);
        }
      }
    };
    var s = document.createElement('script');
    s.src = MATHJAX;
    s.async = true;
    document.head.appendChild(s);
  }

  function loadMermaid() {
    var dark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    import(MERMAID).then(function (mod) {
      var mermaid = mod.default;
      mermaid.initialize({
        startOnLoad: false,
        theme: dark ? 'dark' : 'neutral',
        securityLevel: 'strict',
        fontFamily: 'Inter, system-ui, sans-serif',
        flowchart: { htmlLabels: true, curve: 'basis' }
      });
      return mermaid.run({ querySelector: 'pre.mermaid' });
    }).catch(function (err) {
      /* leave the diagram source visible rather than an empty box */
      document.querySelectorAll('pre.mermaid').forEach(function (p) { p.classList.add('mermaid-failed'); });
      if (window.console) console.warn('Mermaid did not load:', err);
    });
  }

  /* ── mobile chapter drawer ── */
  function drawer() {
    var btn = document.querySelector('.menu-btn');
    var side = document.getElementById('sidebar');
    var scrim = document.querySelector('.scrim');
    if (!btn || !side || !scrim) return;
    function set(open) {
      document.body.classList.toggle('nav-open', open);
      btn.setAttribute('aria-expanded', String(open));
      btn.setAttribute('aria-label', open ? 'Close the chapter list' : 'Open the chapter list');
      scrim.hidden = !open;
      if (open) { var a = side.querySelector('a.active') || side.querySelector('a'); if (a) a.focus(); }
    }
    btn.addEventListener('click', function () { set(!document.body.classList.contains('nav-open')); });
    scrim.addEventListener('click', function () { set(false); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && document.body.classList.contains('nav-open')) { set(false); btn.focus(); }
    });
    /* keep the current chapter in view inside the sidebar */
    var active = side.querySelector('a.active');
    if (active) {
      var a = active.getBoundingClientRect(), s = side.getBoundingClientRect();
      side.scrollTop += a.top - s.top - s.height / 2 + a.height / 2;
    }
  }

  if (prose) {
    var math = convertInlineMath(prose) + convertDisplayMath(prose);
    var diagrams = convertMermaid(prose);
    wrapTables(prose);
    if (math) loadMathJax();
    if (diagrams) loadMermaid();
  }
  drawer();
}());
