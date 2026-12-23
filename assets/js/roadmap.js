// Roadmap 頁：畫連接線、開關說明面板、把學習進度存在瀏覽器（localStorage）。
(() => {
  const load = (slug) => {
    try { return JSON.parse(localStorage.getItem(`roadmap:${slug}`)) || {}; } catch { return {}; }
  };

  // 主題列表頁：顯示每個主題完成了幾項
  document.querySelectorAll('[data-rm-summary]').forEach((el) => {
    const done = Object.values(load(el.dataset.rmSummary)).filter((s) => s === 'done').length;
    if (done) el.textContent = ` · 已完成 ${done}`;
  });

  const root = document.querySelector('[data-roadmap]');
  if (!root) return;
  const map = root.querySelector('.rm-map');
  const svg = root.querySelector('.rm-lines');
  const stages = [...root.querySelectorAll('.rm-stage')];

  // ---- 連接線 ----
  const narrow = matchMedia('(max-width: 860px)');
  const draw = () => {
    const base = map.getBoundingClientRect();
    const box = (el) => {
      const r = el.getBoundingClientRect();
      const l = r.left - base.left, t = r.top - base.top;
      return { l, r: l + r.width, t, b: t + r.height, x: l + r.width / 2, y: t + r.height / 2 };
    };
    const mains = stages.map((s) => box(s.querySelector('.rm-main')));
    let solid = '', dotted = '';
    stages.forEach((stage, i) => {
      const m = mains[i], next = mains[i + 1];
      const targets = [...stage.querySelectorAll('.rm-box, .rm-group:not(.rm-box) .rm-node')].map(box);
      if (narrow.matches) {
        const x = m.l + 14;
        const end = next ? next.t : Math.max(m.b, ...targets.map((t) => t.y));
        solid += `M${x} ${m.b}V${end}`;
        targets.forEach((t) => { dotted += `M${x} ${t.y}H${t.l}`; });
        return;
      }
      if (next) {
        const c = (next.t - m.b) / 2;
        solid += `M${m.x} ${m.b}C${m.x} ${m.b + c} ${next.x} ${next.t - c} ${next.x} ${next.t}`;
      }
      targets.forEach((t) => {
        const left = t.x < m.x;
        const x1 = left ? m.l : m.r, x2 = left ? t.r : t.l, mid = (x1 + x2) / 2;
        dotted += `M${x1} ${m.y}C${mid} ${m.y} ${mid} ${t.y} ${x2} ${t.y}`;
      });
    });
    svg.innerHTML = `<path class="rm-solid" d="${solid}"/><path class="rm-dotted" d="${dotted}"/>`;
  };
  new ResizeObserver(draw).observe(map);
  draw();

  // ---- 進度 ----
  const slug = root.dataset.roadmap;
  let progress = load(slug);
  const nodes = [...root.querySelectorAll('.rm-node')];
  const TEXT = { learning: '學習中', done: '已完成' };
  const paint = () => {
    let done = 0;
    nodes.forEach((n) => {
      const status = progress[n.dataset.id] || '';
      n.dataset.status = status;
      const name = n.querySelector('.rm-name').textContent;
      if (status) n.setAttribute('aria-label', `${name}（${TEXT[status]}）`);
      else n.removeAttribute('aria-label');
      if (status === 'done' && n.querySelector('.rm-tag-core')) done++; // 進度只算必學
    });
    root.querySelector('[data-rm-done]').textContent = done;
    root.querySelector('progress').value = done;
  };
  paint();
  addEventListener('storage', (e) => {
    if (e.key === `roadmap:${slug}`) { progress = load(slug); paint(); }
  });

  // ---- 說明面板 ----
  const panel = document.querySelector('.rm-panel');
  const KIND = { core: '必學', alt: '擇一即可', later: '進階，之後再學' };
  let current = null;
  const syncStatus = () => panel.querySelectorAll('[data-status]').forEach((b) => {
    b.setAttribute('aria-pressed', String(b.dataset.status === (progress[current] || '')));
  });
  const open = (button) => {
    current = button.dataset.id;
    const isNode = button.classList.contains('rm-node');
    const tag = isNode && button.querySelector('.rm-tag').className.match(/rm-tag-(\w+)/)[1];
    panel.querySelector('.rm-panel-kind').textContent = isNode ? KIND[tag] : '階段';
    panel.querySelector('#rm-panel-title').textContent = (button.querySelector('.rm-name') || button).textContent;
    panel.querySelector('.rm-panel-info').innerHTML = root.querySelector(`[data-info="${CSS.escape(current)}"]`).innerHTML;
    panel.querySelector('.rm-status').hidden = panel.querySelector('.rm-note').hidden = !isNode;
    syncStatus();
    history.replaceState(null, '', `#${current}`);
    if (!panel.open) panel.showModal();
  };
  map.addEventListener('click', (e) => {
    const button = e.target.closest('[data-id]');
    if (button) open(button);
  });
  panel.addEventListener('click', (e) => {
    if (e.target === panel || e.target.closest('.rm-close')) { panel.close(); return; }
    const button = e.target.closest('[data-status]');
    if (!button) return;
    if (button.dataset.status) progress[current] = button.dataset.status;
    else delete progress[current];
    try { localStorage.setItem(`roadmap:${slug}`, JSON.stringify(progress)); } catch { /* 無法儲存時仍可使用 */ }
    syncStatus();
    paint();
  });
  panel.addEventListener('close', () => history.replaceState(null, '', location.pathname + location.search));

  // 網址帶 #節點 時直接打開該節點
  const fromHash = () => {
    const id = decodeURIComponent(location.hash.slice(1));
    const button = id && map.querySelector(`[data-id="${CSS.escape(id)}"]`);
    if (button) { button.scrollIntoView({ block: 'center' }); open(button); }
  };
  addEventListener('hashchange', fromHash);
  fromHash();
})();
