// 蛋白質結構四個層級的互動 3D 模型（layouts/_shortcodes/protein-3d.html）。
// 結構是 RCSB Protein Data Bank 的實驗座標：1UBQ（泛素）、4HHB（人類血紅素）。
// 捲動到附近才下載 3Dmol.js 與結構檔，不影響文章載入速度。
(() => {
  const LIB = 'https://cdn.jsdelivr.net/npm/3dmol@2.5.3/build/3Dmol-min.js';
  const LIB_HASH = 'sha256-vPQiE3o0tOIGQTqKg6Z8JKGs6E4oK/OxZPa9pq60KiA=';
  const PDB = 'https://files.rcsb.org/view/';

  const C = {
    helix: '#d6457a', sheet: '#d99a00', coil: '#8a93a3',
    core: '#e0702a', shell: '#8fa3bd',
    alpha: '#2f7fc1', alpha2: '#7fb6e3', beta: '#2f9e77', beta2: '#86cfb2', heme: '#d2322d',
  };
  const HYDROPHOBIC = ['VAL', 'LEU', 'ILE', 'MET', 'PHE'];
  const AA = {
    ALA: ['A', '丙胺酸'], ARG: ['R', '精胺酸'], ASN: ['N', '天門冬醯胺'], ASP: ['D', '天門冬胺酸'],
    CYS: ['C', '半胱胺酸'], GLN: ['Q', '麩醯胺酸'], GLU: ['E', '麩胺酸'], GLY: ['G', '甘胺酸'],
    HIS: ['H', '組胺酸'], ILE: ['I', '異白胺酸'], LEU: ['L', '白胺酸'], LYS: ['K', '離胺酸'],
    MET: ['M', '甲硫胺酸'], PHE: ['F', '苯丙胺酸'], PRO: ['P', '脯胺酸'], SER: ['S', '絲胺酸'],
    THR: ['T', '蘇胺酸'], TRP: ['W', '色胺酸'], TYR: ['Y', '酪胺酸'], VAL: ['V', '纈胺酸'],
  };

  // 3Dmol 畫箭頭時會把 ss 暫時改成 'arrow start'／'arrow end'，那也是 β-摺板
  const ssColor = (a) => (a.ss === 'h' ? C.helix : /^(s|arrow)/.test(a.ss) ? C.sheet : C.coil);
  const isCore = (resn) => HYDROPHOBIC.includes(resn);

  const LEVELS = [
    {
      tab: '一級', name: '序列', pdb: '1UBQ',
      text: '胺基酸像珠子一樣串成一條鏈。顏色由藍到紅，代表從頭（N 端）到尾（C 端）的順序。點下方的字母，可以看到它在立體結構中的位置。',
      legend: [['linear-gradient(90deg, hsl(230 75% 55%), hsl(115 75% 45%), hsl(0 75% 52%))', '開頭 → 結尾', true]],
      color: (a, n) => rainbow(a.resi, n),
      style(v, n) {
        const colorfunc = (a) => rainbow(a.resi, n);
        v.setStyle({}, { cartoon: { style: 'trace', thickness: 0.35, colorfunc } });
        v.addStyle({ atom: 'CA' }, { sphere: { radius: 0.85, colorfunc } });
      },
    },
    {
      tab: '二級', name: '局部構形', pdb: '1UBQ',
      text: '同一條鏈的局部會形成規則的形狀：捲成彈簧狀的是 α-螺旋，攤平成箭頭、彼此並排的是 β-摺板。',
      legend: [[C.helix, '螺旋'], [C.sheet, 'β-摺板'], [C.coil, '連接的環']],
      color: ssColor,
      style(v) { v.setStyle({}, { cartoon: { colorfunc: ssColor, arrows: true } }); },
    },
    {
      tab: '三級', name: '整體摺疊', pdb: '1UBQ',
      text: '整條鏈再摺成一個緊密的球體。橘色是怕水的（疏水性）側鏈，轉動看看：它們大多藏在內部，這就是穩定結構的疏水作用。',
      legend: [[C.core, '疏水性側鏈'], [C.shell, '主鏈']],
      color: (a) => (isCore(a.resn) ? C.core : C.shell),
      style(v) {
        v.setStyle({}, { cartoon: { color: C.shell, opacity: 0.75 } });
        v.addStyle({ resn: HYDROPHOBIC, not: { atom: ['N', 'C', 'O'] } }, { sphere: { color: C.core, scale: 0.55 }, stick: { color: C.core, radius: 0.18 } });
      },
    },
    {
      tab: '四級', name: '多鏈組裝', pdb: '4HHB',
      text: '換成血紅素：兩個 α 次單元（藍）和兩個 β 次單元（綠）組成一個複合體。紅色是血基質，每個次單元各有一個，氧氣就結合在它中央的鐵原子上。',
      legend: [[C.alpha, 'α 次單元'], [C.beta, 'β 次單元'], [C.heme, '血基質']],
      style(v) {
        v.setStyle({}, {});
        Object.entries({ A: C.alpha, C: C.alpha2, B: C.beta, D: C.beta2 })
          .forEach(([chain, color]) => v.setStyle({ chain, hetflag: false }, { cartoon: { color } }));
        v.setStyle({ resn: 'HEM' }, { stick: { color: C.heme, radius: 0.3 } });
        v.addStyle({ resn: 'HEM', elem: 'FE' }, { sphere: { color: C.heme, radius: 1 } });
      },
    },
  ];

  function rainbow(resi, n) {
    const t = Math.min(1, Math.max(0, (resi - 1) / (n - 1)));
    const h = 230 * (1 - t), s = 0.75, l = 0.5;
    const f = (k0) => {
      const k = (k0 + h / 30) % 12;
      const c = l - s * Math.min(l, 1 - l) * Math.max(-1, Math.min(k - 3, 9 - k, 1));
      return Math.round(255 * c).toString(16).padStart(2, '0');
    };
    return `#${f(0)}${f(8)}${f(4)}`;
  }

  // 二級結構採用 PDB 檔的 HELIX／SHEET 標註，而不是套件自己的推算
  function setStructure(model, data) {
    const ranges = data.split('\n').flatMap((x) => {
      if (x.startsWith('HELIX ')) return [['h', x[19], +x.slice(21, 25), +x.slice(33, 37)]];
      if (x.startsWith('SHEET ')) return [['s', x[21], +x.slice(22, 26), +x.slice(33, 37)]];
      return [];
    });
    model.selectedAtoms({ hetflag: false }).forEach((a) => {
      const m = ranges.find(([, chain, from, to]) => chain === a.chain && a.resi >= from && a.resi <= to);
      a.ss = m ? m[0] : 'c';
      a.ssbegin = !!m && a.resi === m[2];
      a.ssend = !!m && a.resi === m[3];
    });
  }

  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  };
  const button = (cls, text) => Object.assign(el('button', cls, text), { type: 'button' });

  let lib;
  const loadLib = () => (lib ??= new Promise((ok, fail) => {
    const s = Object.assign(document.createElement('script'), {
      src: LIB, integrity: LIB_HASH, crossOrigin: 'anonymous', onload: ok,
      onerror: () => { lib = undefined; s.remove(); fail(new Error('3Dmol.js')); },
    });
    document.head.append(s);
  }));

  const files = {};
  const loadPdb = (id) => (files[id] ??= fetch(`${PDB}${id}.pdb`)
    .then((r) => { if (!r.ok) throw new Error(id); return r.text(); })
    .catch((e) => { delete files[id]; throw e; }));

  function init(root) {
    const app = root.querySelector('.p3d-app');
    app.textContent = '';

    const tabs = el('div', 'p3d-tabs');
    tabs.setAttribute('role', 'group');
    tabs.setAttribute('aria-label', '結構層級');
    const tabButtons = LEVELS.map((l, i) => {
      const b = button('p3d-tab');
      b.append(el('strong', '', l.tab), el('span', '', l.name));
      b.addEventListener('click', () => show(i));
      tabs.append(b);
      return b;
    });

    const stage = el('div', 'p3d-stage');
    const canvas = el('div', 'p3d-canvas');
    canvas.setAttribute('role', 'img');
    const status = el('div', 'p3d-status');
    status.setAttribute('role', 'status');
    const tools = el('div', 'p3d-tools');
    const spinB = button('', '');
    const zoomIn = button('', '＋');
    const zoomOut = button('', '－');
    const reset = button('', '重設');
    zoomIn.setAttribute('aria-label', '放大');
    zoomOut.setAttribute('aria-label', '縮小');
    tools.append(spinB, zoomIn, zoomOut, reset);
    stage.append(canvas, status, tools);

    const text = el('p', 'p3d-text');
    const legend = el('div', 'p3d-legend');
    const seq = el('div', 'p3d-seq');
    seq.setAttribute('role', 'group');
    seq.setAttribute('aria-label', '胺基酸序列');
    app.append(tabs, stage, legend, text, seq);

    let viewer, level = 0, loaded = null, residues = [], picked = null, label = null;
    let spinning = !matchMedia('(prefers-reduced-motion: reduce)').matches, visible = true, request = 0;

    const applySpin = () => {
      spinB.textContent = spinning ? '停止旋轉' : '自動旋轉';
      if (viewer) viewer.spin(spinning && visible ? 'y' : false, 0.5);
    };

    // 一般滾輪留給頁面捲動；按住 Ctrl 才縮放模型
    stage.addEventListener('wheel', (e) => { if (!e.ctrlKey) e.stopPropagation(); }, { capture: true });

    spinB.addEventListener('click', () => { spinning = !spinning; applySpin(); });
    zoomIn.addEventListener('click', () => viewer?.zoom(1.25, 200));
    zoomOut.addEventListener('click', () => viewer?.zoom(0.8, 200));
    reset.addEventListener('click', () => {
      if (!viewer) return;
      picked = null;
      viewer.setView(home);
      paint();
    });

    let home;
    function paint() {
      const l = LEVELS[level];
      l.style(viewer, residues.length);
      if (label) { viewer.removeLabel(label); label = null; }
      const r = l.pdb === '1UBQ' && residues.find((x) => x.resi === picked);
      if (r) {
        viewer.addStyle({ resi: r.resi, not: { atom: ['N', 'C', 'O'] } }, { sphere: { color: '#7c3aed', scale: 0.6 } });
        label = viewer.addLabel(`${r.resi} ${AA[r.resn][1]}（${AA[r.resn][0]}）`, {
          position: { x: r.x, y: r.y, z: r.z }, screenOffset: { x: 24, y: 24 },
          backgroundColor: '#17191f', backgroundOpacity: 0.88, fontColor: '#ffffff', fontSize: 14, inFront: true,
        });
      }
      viewer.render();
      paintSeq();
    }

    function buildSeq() {
      seq.textContent = '';
      residues.forEach((r, i) => {
        const b = button('p3d-aa', AA[r.resn][0]);
        b.title = `${r.resi} ${AA[r.resn][1]}`;
        b.setAttribute('aria-label', b.title);
        b.tabIndex = i ? -1 : 0;
        b.addEventListener('click', () => pick(r.resi));
        seq.append(b);
      });
    }
    seq.addEventListener('keydown', (e) => {
      const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      const next = step && seq.children[[...seq.children].indexOf(e.target) + step];
      if (!next) return;
      e.preventDefault();
      e.target.tabIndex = -1;
      next.tabIndex = 0;
      next.focus();
    });

    function paintSeq() {
      const l = LEVELS[level];
      seq.hidden = l.pdb !== '1UBQ';
      if (seq.hidden) return;
      residues.forEach((r, i) => {
        const b = seq.children[i];
        b.style.setProperty('--c', l.color(r, residues.length));
        b.setAttribute('aria-pressed', String(r.resi === picked));
      });
    }

    function pick(resi) {
      picked = picked === resi ? null : resi;
      paint();
    }

    async function show(i) {
      level = i;
      const l = LEVELS[i], mine = ++request;
      tabButtons.forEach((b, k) => b.setAttribute('aria-pressed', String(k === i)));
      text.textContent = l.text;
      canvas.setAttribute('aria-label', `${l.pdb === '1UBQ' ? '泛素' : '血紅素'}的${l.tab}結構 3D 模型`);
      legend.textContent = '';
      l.legend.forEach(([bg, name, wide]) => {
        const item = el('span');
        const dot = el('i', wide ? 'wide' : '');
        dot.style.background = bg;
        item.append(dot, name);
        legend.append(item);
      });
      try {
        if (loaded !== l.pdb) status.textContent = '模型載入中…';
        const [data] = await Promise.all([loadPdb(l.pdb), loadLib()]);
        if (mine !== request) return;
        viewer ??= window.$3Dmol.createViewer(canvas, { backgroundColor: 'white', backgroundAlpha: 0, antialias: true });
        if (loaded !== l.pdb) {
          viewer.removeAllLabels();
          label = null;
          viewer.removeAllModels();
          const model = viewer.addModel(data, 'pdb');
          setStructure(model, data);
          viewer.setStyle({}, {});
          if (l.pdb === '1UBQ') {
            residues = model.selectedAtoms({ atom: 'CA' });
            buildSeq();
            viewer.setClickable({ resn: Object.keys(AA) }, true, (a) => pick(a.resi));
          }
          viewer.zoomTo({ hetflag: false });
          viewer.zoom(l.pdb === '1UBQ' ? 1.4 : 1.1);
          home = viewer.getView();
          loaded = l.pdb;
        }
        status.textContent = '';
        paint();
        applySpin();
      } catch (e) {
        if (mine !== request) return;
        status.textContent = '模型載入失敗，請檢查網路。';
        const again = button('', '再試一次');
        again.addEventListener('click', () => show(level));
        status.append(again);
      }
    }

    new ResizeObserver(() => viewer?.resize()).observe(canvas);
    new IntersectionObserver((es) => { visible = es.at(-1).isIntersecting; applySpin(); }).observe(stage);
    applySpin();
    show(0);
  }

  document.querySelectorAll('.p3d').forEach((root) => {
    const io = new IntersectionObserver((es) => {
      if (!es.some((e) => e.isIntersecting)) return;
      io.disconnect();
      init(root);
    }, { rootMargin: '600px' });
    io.observe(root);
  });
})();
