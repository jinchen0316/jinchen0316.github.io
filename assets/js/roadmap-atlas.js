// 領域地圖（總地圖和各領域共用）：畫母領域之間的線、滑過時標出相關領域、開關說明面板。
(() => {
  const map = document.querySelector('.at-map');
  const ordered = 'ordered' in map.dataset; // 有先後順序時才畫箭頭
  const tip = ordered ? 5 : 0;
  const svg = map.querySelector('.at-lines');
  const rows = [...map.querySelectorAll('.at-row')].map((r) => [...r.querySelectorAll('.at-area')]);
  const areas = {};
  rows.forEach((row, r) => row.forEach((el, c) => { areas[el.dataset.area] = { el, r, c }; }));
  const edges = Object.entries(areas).flatMap(([to, { el }]) =>
    el.dataset.links.split(' ').filter(Boolean).map((from) => ({ from, to })));
  // 同一列的用左右側相連，其餘從下緣接到上緣
  const vertical = edges.filter((e) => areas[e.from].r !== areas[e.to].r);
  const GAP = 26; // 同一邊有多條線時的間距

  const draw = () => {
    if (!svg.getClientRects().length) return; // 窄螢幕改用文字列出先備領域
    const base = map.getBoundingClientRect();
    const box = (el) => {
      const b = el.getBoundingClientRect();
      return { l: b.left - base.left, r: b.right - base.left, t: b.top - base.top, b: b.bottom - base.top };
    };
    const grid = rows.map((row) => row.map(box));
    const at = (id) => grid[areas[id].r][areas[id].c];
    // 每條線在方塊邊緣的位置，依另一端的左右順序排開，減少交叉
    const port = (edge, own, other) => {
      const group = vertical.filter((e) => e[own] === edge[own])
        .sort((a, b) => areas[a[other]].c - areas[b[other]].c || areas[a[other]].r - areas[b[other]].r);
      const b = at(edge[own]);
      return (b.l + b.r) / 2 + (group.indexOf(edge) - (group.length - 1) / 2) * GAP;
    };
    const lanes = {};
    const paths = edges.map((edge) => {
      const s = areas[edge.from], t = areas[edge.to], a = at(edge.from), b = at(edge.to);
      if (s.r === t.r) return `M${a.r} ${(a.t + a.b) / 2}H${b.l - tip}`;
      const x1 = port(edge, 'from', 'to'), x2 = port(edge, 'to', 'from');
      const curve = (x, y, x3, y3) => { const m = (y + y3) / 2; return `C${x} ${m} ${x3} ${m} ${x3} ${y3}`; };
      const end = b.t - tip;
      if (t.r === s.r + 1) return `M${x1} ${a.b}${curve(x1, a.b, x2, end)}`;
      // 跨越多列：走欄與欄之間的空隙，不穿過方塊
      const g = t.c > s.c ? s.c : Math.max(s.c - 1, 0);
      const lane = lanes[g] = (lanes[g] ?? -1) + 1;
      const cells = grid[s.r + 1];
      const x = (cells[g].r + cells[g + 1].l) / 2 + (lane % 2 ? 1 : -1) * Math.ceil(lane / 2) * 14;
      const top = cells[g].t, bottom = grid[t.r - 1][g].b;
      return `M${x1} ${a.b}${curve(x1, a.b, x, top)}V${bottom}${curve(x, bottom, x2, end)}`;
    });
    svg.innerHTML = '<defs><marker id="at-arrow" viewBox="0 0 8 8" refX="4" refY="4" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0L8 4L0 8z"/></marker></defs>'
      + edges.map((e, i) => `<path data-from="${e.from}" data-to="${e.to}"${ordered ? ' marker-end="url(#at-arrow)"' : ''} d="${paths[i]}"/>`).join('');
    highlight(map.dataset.active); // 重畫後線是新的，要重新標記
  };

  // ---- 標出相關領域 ----
  const highlight = (id) => {
    if (id) map.dataset.active = id; else delete map.dataset.active;
    const on = new Set([id]);
    edges.forEach((e) => { if (e.from === id) on.add(e.to); if (e.to === id) on.add(e.from); });
    Object.entries(areas).forEach(([key, { el }]) => el.classList.toggle('is-on', on.has(key)));
    svg.querySelectorAll(':scope > path').forEach((p) => p.classList.toggle('is-on', p.dataset.from === id || p.dataset.to === id));
  };
  new ResizeObserver(draw).observe(map);
  draw();
  const areaOf = (el) => el?.closest?.('.at-area')?.dataset.area;
  if (matchMedia('(hover: hover)').matches) {
    map.addEventListener('pointerover', (e) => highlight(areaOf(e.target)));
    map.addEventListener('pointerleave', () => highlight());
  }
  map.addEventListener('focusin', (e) => { if (e.target.matches(':focus-visible')) highlight(areaOf(e.target)); });
  map.addEventListener('focusout', () => highlight());

  // ---- 說明面板 ----
  const panel = document.querySelector('.at-panel');
  const open = (id) => {
    panel.querySelector('h2').textContent = document.getElementById(`${id}-name`).textContent;
    panel.querySelector('.rm-panel-info').innerHTML = map.querySelector(`[data-info="${id}"]`).innerHTML;
    history.replaceState(null, '', `#${id}`);
    if (!panel.open) panel.showModal();
    panel.scrollTop = 0;
  };
  document.querySelector('.rm').addEventListener('click', (e) => {
    const button = e.target.closest('[data-open]');
    if (button) open(button.dataset.open);
    else if (e.target === panel || e.target.closest('.rm-close')) panel.close();
  });
  panel.addEventListener('close', () => history.replaceState(null, '', location.pathname + location.search));
  // 網址帶 #領域 時，捲到那一格並框起來
  const fromHash = () => {
    const id = decodeURIComponent(location.hash.slice(1));
    Object.entries(areas).forEach(([key, { el }]) => el.classList.toggle('is-target', key === id));
    areas[id]?.el.scrollIntoView({ block: 'center' });
  };
  addEventListener('hashchange', fromHash);
  fromHash();
})();
