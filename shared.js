/* ============================================================
   UI Craft Bench — shared scripts
   ============================================================ */

// ---------------- Tooltip ----------------
const tip = (() => {
  let el = null;
  function ensure() {
    if (!el) {
      el = document.createElement('div');
      el.className = 'tooltip';
      document.body.appendChild(el);
    }
    return el;
  }
  return {
    show(html, x, y) {
      const e = ensure();
      e.innerHTML = html;
      e.style.left = x + 'px';
      e.style.top = y + 'px';
      e.classList.add('show');
    },
    hide() { if (el) el.classList.remove('show'); }
  };
})();

function attachTip(node, html) {
  node.addEventListener('mousemove', (ev) => tip.show(html, ev.clientX, ev.clientY));
  node.addEventListener('mouseleave', () => tip.hide());
}

// ---------------- Scroll-triggered reveal ----------------
function initScrollReveal() {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.scroll-reveal').forEach(el => io.observe(el));
}

// ---------------- Color helpers ----------------
// Rank-based color scale (1 = best/cyan, 10 = worst/red)
function rankColor(rank) {
  // Map 1..10 to a gradient: cyan -> grape-light -> lavender -> neutral -> warm
  const stops = [
    { r: 1, c: [0, 224, 255] },      // cyan
    { r: 2, c: [142, 125, 255] },    // grape medium
    { r: 3, c: [167, 164, 255] },    // grape light
    { r: 4, c: [194, 199, 255] },    // lavender
    { r: 5, c: [210, 220, 229] },    // neutral 20
    { r: 6, c: [220, 215, 215] },
    { r: 7, c: [235, 200, 190] },
    { r: 8, c: [240, 175, 160] },
    { r: 9, c: [225, 130, 120] },
    { r:10, c: [192, 80, 80] },
  ];
  // Round for fractional ranks (e.g. 9.5)
  const lower = stops.find(s => s.r >= Math.floor(rank)) || stops[stops.length-1];
  const upper = stops.find(s => s.r >= Math.ceil(rank)) || lower;
  if (lower === upper) return `rgb(${lower.c.join(',')})`;
  const t = rank - Math.floor(rank);
  const mix = lower.c.map((v, i) => Math.round(v + (upper.c[i] - v) * t));
  return `rgb(${mix.join(',')})`;
}

// Rubric score color: 1..5
function rubricColor(score) {
  // 5 = cyan, 3 = lavender, 1 = neutral
  if (score >= 4.5) return '#00E0FF';
  if (score >= 3.5) return '#8E7DFF';
  if (score >= 2.5) return '#C2C7FF';
  if (score >= 1.5) return '#D2DCE5';
  return '#EDF3F8';
}

// ---------------- SVG helper ----------------
function svgEl(tag, attrs = {}, text) {
  const e = document.createElementNS('http://www.w3.org/2000/svg', tag);
  Object.entries(attrs).forEach(([k, v]) => e.setAttribute(k, v));
  if (text !== undefined) e.textContent = text;
  return e;
}

// ============================================================
// CHART 1: Mean rank bar chart with CI error bars (horizontal)
// ============================================================
function renderMeanRankChart(container, models, opts = {}) {
  container.innerHTML = '';
  const MIN_W = 600;
  const width = Math.max(container.clientWidth || 720, MIN_W);
  const rowH = 36;
  const padLeft = 170;
  const padRight = 80;
  const padTop = 30;
  const padBottom = 30;
  const innerW = width - padLeft - padRight;
  const height = padTop + padBottom + rowH * models.length;
  const xMin = 1;
  const xMax = 10;
  const x = v => padLeft + (v - xMin) / (xMax - xMin) * innerW;

  const svg = svgEl('svg', { viewBox: `0 0 ${width} ${height}`, width: width, height: height, class: 'chart-svg' });

  // Gridlines + axis labels
  const ticks = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  ticks.forEach(t => {
    svg.appendChild(svgEl('line', {
      x1: x(t), x2: x(t), y1: padTop, y2: height - padBottom,
      class: 'gridline'
    }));
    const tx = svgEl('text', {
      x: x(t), y: height - padBottom + 14,
      'text-anchor': 'middle', class: 'axis-text'
    }, t);
    tx.style.fontFamily = 'JetBrains Mono, monospace';
    tx.style.fontSize = '10.5px';
    tx.style.fill = 'var(--text-secondary)';
    svg.appendChild(tx);
  });

  // X axis title
  const xTitle = svgEl('text', {
    x: padLeft + innerW / 2, y: height - 4,
    'text-anchor': 'middle'
  }, 'Mean rank across 35 prompts (lower is better)');
  xTitle.style.fontSize = '11px';
  xTitle.style.fill = 'var(--text-secondary)';
  svg.appendChild(xTitle);

  // Rows
  models.forEach((m, i) => {
    const y = padTop + i * rowH + rowH / 2;
    const g = svgEl('g', { class: 'bar-row', 'data-slug': m.slug });

    // Label
    const lbl = svgEl('text', { x: padLeft - 12, y: y + 4, 'text-anchor': 'end', class: 'bar-name' }, m.name);
    g.appendChild(lbl);

    // Bar (animated from 0)
    const bar = svgEl('rect', {
      x: padLeft, y: y - 9, width: 0, height: 18,
      class: `bar-fill tier-${m.tier}`,
      rx: 3
    });
    bar.dataset.targetWidth = x(m.mean) - padLeft;
    g.appendChild(bar);

    // CI line (animated)
    const ciLine = svgEl('line', {
      x1: x(m.mean), x2: x(m.mean),
      y1: y, y2: y,
      class: 'ci-line'
    });
    ciLine.dataset.x1 = x(m.ci[0]);
    ciLine.dataset.x2 = x(m.ci[1]);
    g.appendChild(ciLine);
    const capL = svgEl('line', {
      x1: x(m.mean), x2: x(m.mean), y1: y, y2: y, class: 'ci-cap'
    });
    capL.dataset.x = x(m.ci[0]);
    capL.dataset.y1 = y - 5;
    capL.dataset.y2 = y + 5;
    g.appendChild(capL);
    const capR = svgEl('line', {
      x1: x(m.mean), x2: x(m.mean), y1: y, y2: y, class: 'ci-cap'
    });
    capR.dataset.x = x(m.ci[1]);
    capR.dataset.y1 = y - 5;
    capR.dataset.y2 = y + 5;
    g.appendChild(capR);

    // Value label
    const val = svgEl('text', {
      x: padLeft + innerW + 8, y: y + 4,
      'text-anchor': 'start', class: 'bar-val'
    }, m.mean.toFixed(2));
    g.appendChild(val);

    // Click → model page
    g.style.cursor = 'pointer';
    g.addEventListener('click', () => {
      const base = opts.modelBase || 'models/';
      window.location.href = base + m.slug + '.html';
    });

    // Tooltip
    const tipHtml = `
      <strong>${m.name}</strong><br>
      Rank ${m.rank} · Tier ${m.tier}<br>
      Mean ${m.mean.toFixed(2)} · CI ${m.ci[0].toFixed(2)}–${m.ci[1].toFixed(2)}<br>
      ${m.wins} wins · ${m.top3} top-3 · ${m.bottom} bottom
    `;
    attachTip(g, tipHtml);

    svg.appendChild(g);
  });

  container.appendChild(svg);

  // Animate bars in after a frame
  requestAnimationFrame(() => {
    svg.querySelectorAll('.bar-fill').forEach((b, i) => {
      setTimeout(() => {
        b.setAttribute('width', b.dataset.targetWidth);
      }, 80 + i * 50);
    });
    svg.querySelectorAll('.ci-line').forEach((l, i) => {
      setTimeout(() => {
        l.setAttribute('x1', l.dataset.x1);
        l.setAttribute('x2', l.dataset.x2);
      }, 280 + i * 50);
    });
    svg.querySelectorAll('.ci-cap').forEach((c, i) => {
      setTimeout(() => {
        c.setAttribute('x1', c.dataset.x);
        c.setAttribute('x2', c.dataset.x);
        c.setAttribute('y1', c.dataset.y1);
        c.setAttribute('y2', c.dataset.y2);
      }, 280 + Math.floor(i/2) * 50);
    });
  });
}

// ============================================================
// CHART 2: Per-category heatmap
// ============================================================
function renderCategoryHeatmap(container, models, categories, opts = {}) {
  container.innerHTML = '';
  const MIN_W = 600;
  const width = Math.max(container.clientWidth || 720, MIN_W);
  const cellH = 32;
  const labelW = 170;
  const valueW = 60;
  const padTop = 40;
  const padBottom = 8;
  const innerW = width - labelW - valueW;
  const cellW = innerW / categories.length;
  const height = padTop + padBottom + models.length * cellH;

  const svg = svgEl('svg', { viewBox: `0 0 ${width} ${height}`, width: width, height: height, class: 'chart-svg heatmap' });

  // Column headers
  categories.forEach((c, i) => {
    const t = svgEl('text', {
      x: labelW + i * cellW + cellW / 2,
      y: padTop - 12,
      'text-anchor': 'middle', class: 'colhead'
    }, c.label);
    svg.appendChild(t);
  });

  // Mean column header
  const meanH = svgEl('text', {
    x: labelW + innerW + valueW / 2,
    y: padTop - 12,
    'text-anchor': 'middle', class: 'colhead'
  }, 'Mean');
  svg.appendChild(meanH);

  models.forEach((m, i) => {
    const yRow = padTop + i * cellH;

    // Row label (click → model page)
    const lbl = svgEl('text', {
      x: labelW - 12, y: yRow + cellH / 2 + 4,
      'text-anchor': 'end', class: 'heatmap-row-label label'
    }, m.name);
    lbl.style.cursor = 'pointer';
    lbl.addEventListener('click', () => {
      window.location.href = (opts.modelBase || 'models/') + m.slug + '.html';
    });
    svg.appendChild(lbl);

    categories.forEach((c, j) => {
      const val = m.category[c.key];
      const cx = labelW + j * cellW + 2;
      const cy = yRow + 3;
      const cw = cellW - 4;
      const ch = cellH - 6;
      const fill = rankColor(val);
      const rect = svgEl('rect', {
        x: cx, y: cy, width: 0, height: ch,
        rx: 3, fill: fill,
        class: 'heatmap-cell'
      });
      rect.dataset.targetW = cw;
      rect.dataset.targetX = cx;
      svg.appendChild(rect);
      // Value
      const vt = svgEl('text', {
        x: cx + cw / 2, y: cy + ch / 2 + 4,
        'text-anchor': 'middle', class: 'cellval',
        fill: val < 5 ? '#070047' : (val > 7 ? '#fff' : '#070047')
      }, val.toFixed(1));
      vt.style.opacity = '0';
      svg.appendChild(vt);
      attachTip(rect, `<strong>${m.name}</strong><br>${c.label}: rank ${val.toFixed(1)}`);
      rect.addEventListener('click', () => {
        window.location.href = (opts.modelBase || 'models/') + m.slug + '.html';
      });
      // Reveal text after animation
      setTimeout(() => { vt.style.opacity = '1'; }, 600 + i * 30 + j * 20);
    });

    // Mean cell
    const mx = labelW + innerW + 6;
    const mw = valueW - 12;
    const mh = cellH - 6;
    const mfill = rankColor(m.mean);
    const mrect = svgEl('rect', {
      x: mx, y: yRow + 3, width: 0, height: mh,
      rx: 3, fill: mfill, class: 'heatmap-cell'
    });
    mrect.dataset.targetW = mw;
    mrect.dataset.targetX = mx;
    svg.appendChild(mrect);
    const mvt = svgEl('text', {
      x: mx + mw / 2, y: yRow + 3 + mh / 2 + 4,
      'text-anchor': 'middle', class: 'cellval',
      fill: m.mean < 5 ? '#070047' : '#fff'
    }, m.mean.toFixed(2));
    mvt.style.opacity = '0';
    mvt.style.fontWeight = '700';
    svg.appendChild(mvt);
    setTimeout(() => { mvt.style.opacity = '1'; }, 600 + i * 30 + categories.length * 20);
  });

  container.appendChild(svg);

  // Animate
  requestAnimationFrame(() => {
    svg.querySelectorAll('.heatmap-cell').forEach((c, i) => {
      setTimeout(() => {
        c.setAttribute('width', c.dataset.targetW);
      }, 60 + i * 8);
    });
  });
}

// ============================================================
// CHART 3: Per-rubric bar chart for a single model
// ============================================================
function renderModelRubric(container, model, rubric) {
  container.innerHTML = '';
  const MIN_W = 460;
  const width = Math.max(container.clientWidth || 480, MIN_W);
  const barH = 44;
  const padLeft = 120;
  const padRight = 60;
  const padTop = 16;
  const padBottom = 28;
  const innerW = width - padLeft - padRight;
  const height = padTop + padBottom + rubric.length * barH;

  const svg = svgEl('svg', { viewBox: `0 0 ${width} ${height}`, width: width, height: height, class: 'chart-svg' });
  // Axis (0..5)
  [0, 1, 2, 3, 4, 5].forEach(t => {
    const tx = padLeft + (t / 5) * innerW;
    svg.appendChild(svgEl('line', {
      x1: tx, x2: tx, y1: padTop, y2: height - padBottom + 4,
      class: 'gridline'
    }));
    const lab = svgEl('text', {
      x: tx, y: height - padBottom + 16,
      'text-anchor': 'middle'
    }, t);
    lab.style.fontFamily = 'JetBrains Mono, monospace';
    lab.style.fontSize = '10.5px';
    lab.style.fill = 'var(--text-secondary)';
    svg.appendChild(lab);
  });

  rubric.forEach((r, i) => {
    const y = padTop + i * barH + barH / 2;
    const val = model.rubric[r.key];
    const targetW = (val / 5) * innerW;

    const lbl = svgEl('text', {
      x: padLeft - 12, y: y + 4, 'text-anchor': 'end'
    }, r.label);
    lbl.style.fontSize = '13px';
    lbl.style.fontWeight = '600';
    lbl.style.fill = 'var(--text-primary)';
    svg.appendChild(lbl);

    const weight = svgEl('text', {
      x: padLeft - 12, y: y + 20, 'text-anchor': 'end'
    }, r.weight + '%');
    weight.style.fontFamily = 'JetBrains Mono, monospace';
    weight.style.fontSize = '10.5px';
    weight.style.fill = 'var(--text-secondary)';
    svg.appendChild(weight);

    // BG
    svg.appendChild(svgEl('rect', {
      x: padLeft, y: y - 10, width: innerW, height: 20,
      fill: 'var(--bg-subtle)', rx: 3
    }));
    // Fill
    const bar = svgEl('rect', {
      x: padLeft, y: y - 10, width: 0, height: 20,
      fill: rubricColor(val), rx: 3
    });
    bar.dataset.target = targetW;
    svg.appendChild(bar);
    // Val
    const vt = svgEl('text', {
      x: padLeft + innerW + 8, y: y + 4, 'text-anchor': 'start'
    }, val.toFixed(2));
    vt.style.fontFamily = 'JetBrains Mono, monospace';
    vt.style.fontSize = '12px';
    vt.style.fill = 'var(--text-primary)';
    vt.style.fontWeight = '600';
    svg.appendChild(vt);

    setTimeout(() => bar.setAttribute('width', targetW), 100 + i * 80);
  });

  container.appendChild(svg);
}

// ============================================================
// CHART 4: Per-prompt rank matrix (heatmap)
// ============================================================
function renderPromptMatrix(container, opts = {}) {
  container.innerHTML = '';
  // We'll render as a simple HTML table for accessibility + easy scrolling
  const wrap = document.createElement('div');
  wrap.className = 'matrix-wrap';
  const table = document.createElement('table');
  table.className = 'matrix-table';

  // Header row
  const thead = document.createElement('thead');
  const trh = document.createElement('tr');
  const blank = document.createElement('th');
  blank.className = 'prompt-head';
  blank.textContent = '';
  trh.appendChild(blank);
  MATRIX_MODEL_ORDER.forEach(slug => {
    const m = modelBySlug(slug);
    const th = document.createElement('th');
    th.className = 'model-col';
    const a = document.createElement('a');
    a.href = (opts.modelBase || 'models/') + slug + '.html';
    a.textContent = m.name;
    a.style.color = 'inherit';
    th.appendChild(a);
    trh.appendChild(th);
  });
  thead.appendChild(trh);
  table.appendChild(thead);

  // Body
  const tbody = document.createElement('tbody');
  let currentCat = null;
  PROMPT_MATRIX.forEach((row, idx) => {
    const promptNum = idx + 1;
    const cat = categoryOfPrompt(promptNum);
    if (!currentCat || currentCat.key !== cat.key) {
      const tr = document.createElement('tr');
      const td = document.createElement('td');
      td.colSpan = 11;
      td.className = 'cat-row';
      td.textContent = cat.label;
      tr.appendChild(td);
      tbody.appendChild(tr);
      currentCat = cat;
    }
    const tr = document.createElement('tr');
    const idCell = document.createElement('td');
    idCell.className = 'prompt-id';
    idCell.textContent = 'P' + promptNum;
    tr.appendChild(idCell);
    row.forEach((val, ci) => {
      const td = document.createElement('td');
      const cell = document.createElement('div');
      cell.className = 'matrix-cell';
      cell.style.background = rankColor(val);
      cell.style.color = val < 5 ? '#070047' : (val > 7 ? '#fff' : '#070047');
      cell.textContent = Number.isInteger(val) ? val.toFixed(1) : val.toFixed(1);
      attachTip(cell, `<strong>P${promptNum}</strong> · ${cat.label}<br>${modelBySlug(MATRIX_MODEL_ORDER[ci]).name}: mean rank ${val.toFixed(1)}`);
      td.appendChild(cell);
      tr.appendChild(td);
    });
    tbody.appendChild(tr);
  });
  table.appendChild(tbody);
  wrap.appendChild(table);
  container.appendChild(wrap);
}

// ============================================================
// Model page: prompt-by-prompt strip (35 cells)
// ============================================================
function renderModelPromptStrip(container, slug) {
  container.innerHTML = '';
  const strip = document.createElement('div');
  strip.className = 'prompt-strip';
  for (let i = 1; i <= 35; i++) {
    const rank = rankOnPrompt(slug, i);
    const cat = categoryOfPrompt(i);
    const cell = document.createElement('div');
    cell.className = 'cell';
    cell.style.background = rankColor(rank);
    cell.style.color = rank < 5 ? '#070047' : (rank > 7 ? '#fff' : '#070047');
    cell.textContent = Number.isInteger(rank) ? rank.toFixed(1) : rank.toFixed(1);
    attachTip(cell, `<strong>P${i}</strong> · ${cat.label}<br>Mean rank: ${rank.toFixed(1)}`);
    strip.appendChild(cell);
  }
  container.appendChild(strip);
}

// ============================================================
// Model page: category bar chart (single model)
// ============================================================
function renderModelCategoryBars(container, model, categories) {
  container.innerHTML = '';
  const MIN_W = 460;
  const width = Math.max(container.clientWidth || 480, MIN_W);
  const barH = 36;
  const padLeft = 110;
  const padRight = 50;
  const padTop = 12;
  const padBottom = 28;
  const innerW = width - padLeft - padRight;
  const height = padTop + padBottom + categories.length * barH;

  const svg = svgEl('svg', { viewBox: `0 0 ${width} ${height}`, width: width, height: height, class: 'chart-svg' });

  // X ticks 1..10
  [1, 2, 4, 6, 8, 10].forEach(t => {
    const tx = padLeft + ((t - 1) / 9) * innerW;
    svg.appendChild(svgEl('line', {
      x1: tx, x2: tx, y1: padTop, y2: height - padBottom + 4, class: 'gridline'
    }));
    const lab = svgEl('text', {
      x: tx, y: height - padBottom + 16, 'text-anchor': 'middle'
    }, t);
    lab.style.fontFamily = 'JetBrains Mono, monospace';
    lab.style.fontSize = '10.5px';
    lab.style.fill = 'var(--text-secondary)';
    svg.appendChild(lab);
  });

  // X title
  const xt = svgEl('text', {
    x: padLeft + innerW / 2, y: height - 2, 'text-anchor': 'middle'
  }, 'Mean rank within category (lower is better)');
  xt.style.fontSize = '10.5px';
  xt.style.fill = 'var(--text-secondary)';
  svg.appendChild(xt);

  categories.forEach((c, i) => {
    const y = padTop + i * barH + barH / 2;
    const val = model.category[c.key];
    const targetW = ((val - 1) / 9) * innerW;

    const lbl = svgEl('text', {
      x: padLeft - 12, y: y + 4, 'text-anchor': 'end'
    }, c.label);
    lbl.style.fontSize = '13px';
    lbl.style.fontWeight = '600';
    lbl.style.fill = 'var(--text-primary)';
    svg.appendChild(lbl);

    svg.appendChild(svgEl('rect', {
      x: padLeft, y: y - 9, width: innerW, height: 18,
      fill: 'var(--bg-subtle)', rx: 3
    }));
    const bar = svgEl('rect', {
      x: padLeft, y: y - 9, width: 0, height: 18,
      fill: rankColor(val), rx: 3
    });
    svg.appendChild(bar);
    const vt = svgEl('text', {
      x: padLeft + innerW + 8, y: y + 4, 'text-anchor': 'start'
    }, val.toFixed(1));
    vt.style.fontFamily = 'JetBrains Mono, monospace';
    vt.style.fontSize = '12px';
    vt.style.fontWeight = '600';
    vt.style.fill = 'var(--text-primary)';
    svg.appendChild(vt);

    setTimeout(() => bar.setAttribute('width', targetW), 80 + i * 60);
  });

  container.appendChild(svg);
}

// ============================================================
// CHART: Rubric matrix (rubric dims × models heatmap)
// ============================================================
function renderRubricMatrix(container, models, rubric, opts = {}) {
  container.innerHTML = '';
  const MIN_W = 600;
  const width = Math.max(container.clientWidth || 720, MIN_W);
  const cellH = 32;
  const labelW = 170;
  const padTop = 40;
  const padBottom = 8;
  const innerW = width - labelW;
  const cellW = innerW / rubric.length;
  const height = padTop + padBottom + models.length * cellH;

  const svg = svgEl('svg', { viewBox: `0 0 ${width} ${height}`, width: width, height: height, class: 'chart-svg heatmap' });
  rubric.forEach((r, i) => {
    const t = svgEl('text', {
      x: labelW + i * cellW + cellW / 2,
      y: padTop - 18,
      'text-anchor': 'middle', class: 'colhead'
    }, r.label);
    svg.appendChild(t);
    const w = svgEl('text', {
      x: labelW + i * cellW + cellW / 2,
      y: padTop - 6,
      'text-anchor': 'middle'
    }, r.weight + '%');
    w.style.fontFamily = 'JetBrains Mono, monospace';
    w.style.fontSize = '10.5px';
    w.style.fill = 'var(--text-secondary)';
    svg.appendChild(w);
  });

  models.forEach((m, i) => {
    const yRow = padTop + i * cellH;
    const lbl = svgEl('text', {
      x: labelW - 12, y: yRow + cellH / 2 + 4,
      'text-anchor': 'end', class: 'heatmap-row-label label'
    }, m.name);
    lbl.style.cursor = 'pointer';
    lbl.addEventListener('click', () => {
      window.location.href = (opts.modelBase || 'models/') + m.slug + '.html';
    });
    svg.appendChild(lbl);

    rubric.forEach((r, j) => {
      const val = m.rubric[r.key];
      const cx = labelW + j * cellW + 2;
      const cy = yRow + 3;
      const cw = cellW - 4;
      const ch = cellH - 6;
      const fill = rubricColor(val);
      const rect = svgEl('rect', {
        x: cx, y: cy, width: 0, height: ch,
        rx: 3, fill: fill,
        class: 'heatmap-cell'
      });
      rect.dataset.targetW = cw;
      svg.appendChild(rect);
      const vt = svgEl('text', {
        x: cx + cw / 2, y: cy + ch / 2 + 4,
        'text-anchor': 'middle', class: 'cellval',
        fill: val >= 3.5 ? '#070047' : '#3A4964'
      }, val.toFixed(2));
      vt.style.opacity = '0';
      svg.appendChild(vt);
      attachTip(rect, `<strong>${m.name}</strong><br>${r.label}: ${val.toFixed(2)} / 5`);
      rect.addEventListener('click', () => {
        window.location.href = (opts.modelBase || 'models/') + m.slug + '.html';
      });
      setTimeout(() => { vt.style.opacity = '1'; }, 500 + i * 30 + j * 20);
      setTimeout(() => { rect.setAttribute('width', cw); }, 60 + i * 30 + j * 15);
    });
  });

  container.appendChild(svg);
}

// ============================================================
// Table-of-contents active-section tracker
// ============================================================
function initToc() {
  const tocLinks = document.querySelectorAll('.toc a[href^="#"]');
  if (!tocLinks.length) return;

  const sections = Array.from(tocLinks)
    .map(a => ({
      link: a,
      target: document.getElementById(a.getAttribute('href').slice(1))
    }))
    .filter(s => s.target);

  if (!sections.length) return;

  let rafId = null;
  function update() {
    rafId = null;
    const offset = 140; // px from viewport top counted as "passed"
    let active = sections[0];
    for (const s of sections) {
      if (s.target.getBoundingClientRect().top - offset <= 0) active = s;
    }
    tocLinks.forEach(a => a.classList.remove('active'));
    active.link.classList.add('active');
  }
  function onScroll() {
    if (rafId) return;
    rafId = requestAnimationFrame(update);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  update();
}

// ============================================================
// On load
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
  initScrollReveal();
  initToc();
});

// Re-render on resize (debounced)
let resizeTimer;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    if (window.__renderAll) window.__renderAll();
  }, 250);
});
