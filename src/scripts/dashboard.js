import ForceGraph from 'force-graph';
import { articles, topics } from '../data/content.js';
import { buildGraph, topicColor } from '../lib/graph-data.js';

const root = document.querySelector('[data-dashboard]');
if (root) {
  const base = (import.meta.env.BASE_URL || '/').replace(/\/?$/, '/');
  const graph = buildGraph(articles, topics);
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const softGlow = document.documentElement.dataset.glow === 'soft';

  const focusEl = root.querySelector('[data-dash-focus]');
  const logEl = root.querySelector('[data-dash-log]');
  const clockEl = root.querySelector('[data-dash-clock]');
  const graphEl = root.querySelector('[data-force-graph]');

  const logLines = articles.map((a, i) =>
    `[${String(i + 1).padStart(2, '0')}] INDEXED · ${a.title} · ${a.sourceCount || 0} files`
  );

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderFocus(node) {
    if (!focusEl) return;
    if (!node) {
      focusEl.innerHTML = '<p class="dash-focus-empty">将鼠标移到节点上，或点击锁定详情。</p>';
      return;
    }
    if (node.kind === 'topic') {
      focusEl.innerHTML = `
        <div class="dash-focus-card" style="--accent:${node.color}">
          <span class="dash-focus-kind">TOPIC</span>
          <h3>${node.icon || ''} ${escapeHtml(node.name)}</h3>
          <p>${node.degree} 个资料集连接到此主题</p>
          <a class="dash-link" href="${base}${node.href}">筛选资料库 →</a>
        </div>`;
      return;
    }
    focusEl.innerHTML = `
      <div class="dash-focus-card" style="--accent:${node.color}">
        <span class="dash-focus-kind">COLLECTION</span>
        <h3>${escapeHtml(node.name)}</h3>
        <p>${escapeHtml(node.summary || '')}</p>
        <div class="dash-focus-meta">${escapeHtml(node.type || '')} · ${node.sourceCount || 0} docs · ${escapeHtml(node.level || '')}</div>
        <a class="dash-link" href="${base}${node.href}">打开目录 →</a>
      </div>`;
  }

  function tickClock() {
    if (!clockEl) return;
    clockEl.textContent = new Date().toTimeString().slice(0, 8);
  }
  tickClock();
  if (!reduceMotion) setInterval(tickClock, 1000);

  let logIndex = 0;
  function pushLog() {
    if (!logEl || !logLines.length) return;
    const line = document.createElement('div');
    line.className = 'dash-log-line';
    line.textContent = logLines[logIndex % logLines.length];
    logEl.prepend(line);
    while (logEl.children.length > 8) logEl.lastChild.remove();
    logIndex += 1;
  }
  pushLog();
  if (!reduceMotion) setInterval(pushLog, 2200);

  root.querySelectorAll('[data-count-up]').forEach((el) => {
    const target = Number(el.dataset.countUp || el.textContent || 0);
    if (reduceMotion) {
      el.textContent = String(target);
      return;
    }
    const start = performance.now();
    const duration = 900;
    const step = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - (1 - t) ** 3;
      el.textContent = String(Math.round(target * eased));
      if (t < 1) requestAnimationFrame(step);
    };
    el.textContent = '0';
    requestAnimationFrame(step);
  });

  root.querySelectorAll('[data-topic-color]').forEach((row) => {
    row.style.setProperty('--accent', topicColor(row.dataset.topicColor));
  });

  if (graphEl) {
    let highlight = null;
    let locked = null;

    const fg = ForceGraph()(graphEl)
      .graphData({
        nodes: graph.nodes.map((n) => ({ ...n })),
        links: graph.links.map((l) => ({ ...l }))
      })
      .backgroundColor('rgba(0,0,0,0)')
      .nodeId('id')
      .nodeVal('val')
      .nodeColor((n) => n.color)
      .nodeRelSize(4)
      .linkColor(() => (softGlow ? 'rgba(0,240,255,0.18)' : 'rgba(0,240,255,0.35)'))
      .linkWidth(0.7)
      .linkDirectionalParticles(reduceMotion ? 0 : softGlow ? 1 : 2)
      .linkDirectionalParticleWidth(1.4)
      .linkDirectionalParticleSpeed(0.004)
      .cooldownTicks(reduceMotion ? 40 : 120)
      .onNodeHover((node) => {
        highlight = node;
        if (!locked) renderFocus(node);
        graphEl.style.cursor = node ? 'pointer' : 'grab';
      })
      .onNodeClick((node) => {
        locked = node;
        renderFocus(node);
        if (node?.href) window.location.href = `${base}${node.href}`;
      })
      .nodeCanvasObject((node, ctx, globalScale) => {
        const label = node.kind === 'topic' ? node.name : node.name.slice(0, 18);
        const fontSize = Math.max(10 / globalScale, 2.4);
        const r = Math.sqrt(Math.max(node.val, 1)) * 2.2;
        const active = highlight && (node === highlight || isNeighbor(node, highlight));
        const dim = highlight && !active;
        ctx.beginPath();
        ctx.arc(node.x, node.y, r, 0, 2 * Math.PI);
        ctx.fillStyle = dim ? hexAlpha(node.color, 0.2) : node.color;
        ctx.shadowColor = dim || softGlow ? 'transparent' : node.color;
        ctx.shadowBlur = dim || softGlow ? 0 : 12;
        ctx.fill();
        ctx.shadowBlur = 0;
        if (node.kind === 'topic') {
          ctx.lineWidth = 1.5 / globalScale;
          ctx.strokeStyle = '#fff8';
          ctx.stroke();
        }
        if (globalScale > 0.55 || active) {
          ctx.font = `${fontSize}px JetBrains Mono, ui-monospace, monospace`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'top';
          ctx.fillStyle = dim ? '#ffffff55' : '#e8f7ff';
          ctx.fillText(label, node.x, node.y + r + 1);
        }
      })
      .nodePointerAreaPaint((node, color, ctx) => {
        const r = Math.sqrt(Math.max(node.val, 1)) * 2.6;
        ctx.beginPath();
        ctx.arc(node.x, node.y, r, 0, 2 * Math.PI);
        ctx.fillStyle = color;
        ctx.fill();
      });

    function isNeighbor(a, b) {
      if (a === b) return true;
      return graph.links.some((l) => {
        const s = typeof l.source === 'object' ? l.source.id : l.source;
        const t = typeof l.target === 'object' ? l.target.id : l.target;
        return (s === a.id && t === b.id) || (s === b.id && t === a.id);
      });
    }

    function hexAlpha(hex, alpha) {
      const h = hex.replace('#', '');
      const full = h.length === 3 ? h.split('').map((c) => c + c).join('') : h;
      const n = parseInt(full, 16);
      return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${alpha})`;
    }

    const resize = () => {
      const { width, height } = graphEl.getBoundingClientRect();
      fg.width(width).height(Math.max(height, 280));
    };
    resize();
    window.addEventListener('resize', resize);

    if (!reduceMotion && !softGlow) {
      setInterval(() => {
        const nodes = fg.graphData().nodes;
        if (!nodes.length) return;
        const n = nodes[Math.floor(Math.random() * nodes.length)];
        n.val = (n._baseVal ?? (n._baseVal = n.val)) * (1 + Math.random() * 0.35);
        setTimeout(() => {
          n.val = n._baseVal;
        }, 500);
      }, 1600);
    }
  }
}
