/* 固体物理刷题 App —— 单页应用 */
(function () {
  'use strict';

  const Q = window.QUESTIONS || [];
  const byId = Object.fromEntries(Q.map(q => [q.id, q]));

  // ---------- 本地存储 ----------
  const store = {
    get(key, def) {
      try { const v = localStorage.getItem('sp_' + key); return v === null ? def : JSON.parse(v); }
      catch (e) { return def; }
    },
    set(key, val) { localStorage.setItem('sp_' + key, JSON.stringify(val)); }
  };
  let ratings = store.get('ratings', {});   // {qid: 0不会/1模糊/2会}
  let history = store.get('history', []);   // 刷过的 qid 顺序
  let session = null;                       // {order:[qid], idx, random}
  let currentView = 'home';                 // home/study/browse/wrong

  // ---------- 工具 ----------
  const esc = s => s.replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const chapterList = [...new Set(Q.map(q => q.chapter))];
  function rateLabel(r) { return r === 2 ? '✅' : r === 1 ? '🟡' : r === 0 ? '❌' : ''; }

  function renderMath(el) {
    if (window.renderMathInElement) {
      renderMathInElement(el, {
        delimiters: [
          { left: '\\[', right: '\\]', display: true },
          { left: '\\(', right: '\\)', display: false },
          { left: '$$', right: '$$', display: true },
          { left: '$', right: '$', display: false }
        ],
        throwOnError: false
      });
    }
  }

  let toastTimer;
  function toast(msg) {
    document.querySelectorAll('.toast').forEach(t => t.remove());
    const d = document.createElement('div');
    d.className = 'toast'; d.textContent = msg;
    document.body.appendChild(d);
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => d.remove(), 1600);
  }

  // ---------- 统计 ----------
  function stats() {
    const done = new Set(history).size;
    const wrong = Object.values(ratings).filter(r => r === 0).length;
    const ok = Object.values(ratings).filter(r => r === 2).length;
    const total = Q.length;
    const pct = done ? Math.round(done / total * 100) : 0;
    return { done, wrong, ok, total, pct };
  }

  // ---------- 页面渲染 ----------
  const app = document.getElementById('app');

  function topbar(title, backFn) {
    return `<div class="topbar">
      ${backFn ? `<button class="backbtn" onclick="${backFn}">‹</button>` : ''}
      <h1>${title}</h1>
    </div>`;
  }

  // 首页
  function renderHome() {
    currentView = 'home';
    const s = stats();
    const wrongCount = Q.filter(q => ratings[q.id] === 0).length;
    app.innerHTML = `
      <div class="hero">
        <div class="title">固体物理刷题 📚</div>
        <div class="subtitle">固体理论习题详解 · 全 ${Q.length} 题 · ${chapterList.length} 个章节</div>
      </div>
      <div class="stats">
        <div class="stat"><div class="num">${s.done}</div><div class="lbl">已刷题数</div></div>
        <div class="stat"><div class="num">${s.pct}%</div><div class="lbl">完成进度</div></div>
        <div class="stat"><div class="num">${s.ok}</div><div class="lbl">已掌握</div></div>
        <div class="stat"><div class="num">${wrongCount}</div><div class="lbl">错题数</div></div>
      </div>
      <div class="menu">
        <button class="menu-item primary" onclick="startSession('seq')">
          <span class="ico">🚀</span>
          <span class="txt">顺序刷题<small>从第 1 题开始，跳过已掌握的题</small></span>
          <span class="arrow">›</span>
        </button>
        <button class="menu-item" onclick="startSession('random')">
          <span class="ico">🎲</span>
          <span class="txt">随机刷题<small>随机抽题，检验复习效果</small></span>
          <span class="arrow">›</span>
        </button>
        <button class="menu-item" onclick="renderWrong()">
          <span class="ico">🔥</span>
          <span class="txt">错题本<small>${wrongCount ? `有 ${wrongCount} 道错题待重做` : '暂无错题，继续保持'}</small></span>
          <span class="arrow">›</span>
        </button>
        <button class="menu-item" onclick="renderBrowse()">
          <span class="ico">📖</span>
          <span class="txt">题库浏览<small>按章节/题型筛选，支持搜索</small></span>
          <span class="arrow">›</span>
        </button>
        <button class="menu-item" onclick="renderFormulas()">
          <span class="ico">📐</span>
          <span class="txt">公式速查<small>${FM.reduce((s, c) => s + c.items.length, 0)} 条核心公式 · ${FM.length} 大专题</small></span>
          <span class="arrow">›</span>
        </button>
        ${history.length ? `<button class="menu-item" onclick="resetAll()">
          <span class="ico">🗑️</span>
          <span class="txt" style="color:var(--bad)">清空刷题记录</span>
        </button>` : ''}
      </div>
      <div class="card" style="margin-top:16px;color:var(--sub);font-size:13px">
        💡 刷完一题先自己回忆答案，再点「显示解析」对照，最后自评：
        <b style="color:var(--ok)">会</b>（记住了）/
        <b style="color:var(--warn)">模糊</b>（有印象但答不全）/
        <b style="color:var(--bad)">不会</b>。后两者会自动进入错题本。
      </div>`;
  }

  // 刷题会话
  window.startSession = function (mode) {
    let order;
    if (mode === 'random') {
      order = Q.map(q => q.id);
      // Fisher-Yates 洗牌
      for (let i = order.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [order[i], order[j]] = [order[j], order[i]];
      }
    } else {
      // 顺序：未掌握的在前
      order = Q.filter(q => ratings[q.id] !== 2).map(q => q.id);
      if (!order.length) { toast('全部题目已掌握！进入随机模式'); return startSession('random'); }
    }
    session = { order, idx: 0 };
    renderStudy();
  };

  window.openQuestion = function (qid) {
    const i = session ? session.order.indexOf(qid) : -1;
    if (i >= 0) { session.idx = i; renderStudy(); return; }
    session = { order: [qid], idx: 0 };
    renderStudy();
  };

  function currentQ() {
    if (!session) return null;
    const qid = session.order[session.idx];
    return qid ? byId[qid] : null;
  }

  window.renderStudy = function () {
    currentView = 'study';
    const q = currentQ();
    if (!q) { return renderHome(); }
    if (!history.includes(q.id)) { history.push(q.id); store.set('history', history); }
    const r = ratings[q.id];
    const pct = Math.round((session.idx + 1) / session.order.length * 100);
    app.innerHTML = `
      ${topbar(`第 ${q.no} 题${session.order.length > 1 ? `　(${session.idx + 1}/${session.order.length})` : ''}`, 'goHome()')}
      <div class="progressbar"><div style="width:${pct}%"></div></div>
      <div class="qmeta">
        <span class="tag">${esc(q.chapter)}</span>
        <span class="tag ${q.type === '计算' ? 't-computed' : q.type === '证明' ? 't-proof' : ''}">${q.type}</span>
        ${q.duplicate ? `<span class="tag dup">重复题${q.duplicate_of ? '·同第' + q.duplicate_of + '题' : ''}</span>` : ''}
        ${r !== undefined ? `<span class="tag" style="background:#f7eef1;color:var(--sub)">上次自评: ${rateLabel(r)}${r === 2 ? '会' : r === 1 ? '模糊' : '不会'}</span>` : ''}
      </div>
      <div class="qstem" id="stem"></div>
      <div class="answer-wrap" id="answrap"></div>
      <div class="actions" id="act"></div>
    `;
    document.getElementById('stem').innerHTML = esc(q.stem).replace(/\\\((.+?)\\\)/g, (_, m) => '$' + m + '$');
    renderMath(document.getElementById('stem'));
    paintAnswer();
    paintActions();
    window.scrollTo(0, 0);
  };

  let showAns = false;
  function paintAnswer() {
    const q = currentQ();
    const w = document.getElementById('answrap');
    if (!showAns) {
      w.innerHTML = `<div class="hint">先自己回忆一遍，再点击下方「显示解析」</div>`;
    } else {
      w.innerHTML = `<div class="answer-body">${q.answer}</div>`;
      renderMath(w);
    }
  }
  function paintActions() {
    const q = currentQ();
    const a = document.getElementById('act');
    a.innerHTML = `
      <button class="btn main" onclick="toggleAns()">${showAns ? '🙈 隐藏解析' : '💡 显示解析'}</button>
      ${showAns ? `<div class="row">
        <button class="btn ok" onclick="rate(2)">✅ 会</button>
        <button class="btn warn" onclick="rate(1)">🟡 模糊</button>
        <button class="btn bad" onclick="rate(0)">❌ 不会</button>
      </div>` : ''}
      <div class="row">
        <button class="btn" onclick="prevQ()" ${!session || session.idx === 0 ? 'disabled' : ''}>‹ 上一题</button>
        <button class="btn" onclick="nextQ()">下一题 ›</button>
      </div>
      ${showAns ? `<button class="btn ghost" onclick="skipRate()">跳过自评，直接下一题</button>` : ''}
    `;
  }
  window.toggleAns = function () { showAns = !showAns; paintAnswer(); paintActions(); };
  window.skipRate = function () { nextQ(); };
  window.rate = function (r) {
    const q = currentQ();
    ratings[q.id] = r;
    store.set('ratings', ratings);
    const label = r === 2 ? '已标记为「会」🎉' : r === 1 ? '已标记为「模糊」，稍后再刷' : '已加入错题本 💪';
    toast(label);
    nextQ();
  };
  window.nextQ = function () {
    showAns = false;
    if (session.idx + 1 < session.order.length) { session.idx++; renderStudy(); }
    else { toast('🎉 本轮刷完了！'); renderHome(); session = null; }
  };
  window.prevQ = function () {
    showAns = false;
    if (session.idx > 0) { session.idx--; renderStudy(); }
  };
  window.goHome = function () { session = null; showAns = false; renderHome(); };

  // 错题本
  window.renderWrong = function () {
    currentView = 'wrong';
    const wrongQ = Q.filter(q => ratings[q.id] === 0);
    app.innerHTML = `
      ${topbar(`错题本（${wrongQ.length}）`, 'goHome()')}
      ${wrongQ.length ? `
        <div class="actions" style="margin-top:14px">
          <button class="btn main" onclick="startWrongSession()">🔥 重做全部错题</button>
        </div>
        ${qListHTML(wrongQ)}` :
        `<div class="empty">太棒了，暂无错题！<br>保持这个节奏 🎯</div>`}
    `;
    renderMath(app);
  };
  window.startWrongSession = function () {
    const order = Q.filter(q => ratings[q.id] === 0).map(q => q.id);
    session = { order, idx: 0 };
    renderStudy();
  };

  // 题库浏览
  let browseFilter = { chapter: '全部', type: '全部', kw: '' };
  window.renderBrowse = function () {
    currentView = 'browse';
    app.innerHTML = `
      ${topbar('题库浏览', 'goHome()')}
      <div class="searchbox"><input id="kw" placeholder="搜索题目关键词…" value="${esc(browseFilter.kw)}" oninput="kwChanged(this.value)"></div>
      <div class="chips" id="chapChips">
        ${['全部', ...chapterList].map(c =>
          `<button class="chip ${browseFilter.chapter === c ? 'on' : ''}" onclick="setChapter('${esc(c)}')">${esc(c)}</button>`).join('')}
      </div>
      <div class="chips" id="typeChips">
        ${['全部', '简答', '计算', '证明'].map(t =>
          `<button class="chip ${browseFilter.type === t ? 'on' : ''}" onclick="setType('${t}')">${t}</button>`).join('')}
      </div>
      <div id="qarea"></div>
    `;
    paintQList();
  };
  window.kwChanged = function (v) { browseFilter.kw = v.trim(); paintQList(); };
  window.setChapter = function (c) { browseFilter.chapter = c; renderBrowse(); };
  window.setType = function (t) { browseFilter.type = t; renderBrowse(); };

  function filteredQ() {
    return Q.filter(q => {
      if (browseFilter.chapter !== '全部' && q.chapter !== browseFilter.chapter) return false;
      if (browseFilter.type !== '全部' && q.type !== browseFilter.type) return false;
      if (browseFilter.kw && !(q.stem + q.answer).includes(browseFilter.kw)) return false;
      return true;
    });
  }
  function qListHTML(list) {
    return `<div class="qlist">${list.map(q => `
      <div class="qitem" onclick="openQuestion('${q.id}')">
        <div class="no">${q.no}</div>
        <div class="t">
          ${esc(q.stem).slice(0, 60)}${q.stem.length > 60 ? '…' : ''}
          <div class="meta">
            <span class="tag">${esc(q.chapter)}</span>
            <span class="tag ${q.type === '计算' ? 't-computed' : q.type === '证明' ? 't-proof' : ''}">${q.type}</span>
          </div>
        </div>
        <div class="rate">${rateLabel(ratings[q.id])}</div>
      </div>`).join('')}</div>`;
  }
  function paintQList() {
    const list = filteredQ();
    document.getElementById('qarea').innerHTML = list.length
      ? qListHTML(list)
      : `<div class="empty">没有符合条件的题目</div>`;
    renderMath(document.getElementById('qarea'));
  }

  // 公式速查
  const FM = window.FORMULAS || [];
  let fFilter = { chapter: '全部', kw: '', open: new Set() };
  window.renderFormulas = function () {
    currentView = 'formula';
    app.innerHTML = `
      ${topbar('公式速查 📐', 'goHome()')}
      <div class="searchbox"><input id="fkw" placeholder="搜索公式名称、符号、用法…" value="${esc(fFilter.kw)}" oninput="fkwChanged(this.value)"></div>
      <div class="chips" id="fChips">
        ${['全部', ...FM.map(c => c.chapter)].map(c =>
          `<button class="chip ${fFilter.chapter === c ? 'on' : ''}" onclick="setFChapter('${esc(c)}')">${esc(c)}</button>`).join('')}
      </div>
      <div id="farea"></div>
    `;
    paintFList();
  };
  window.fkwChanged = function (v) { fFilter.kw = v.trim(); paintFList(); };
  window.setFChapter = function (c) { fFilter.chapter = c; renderFormulas(); };
  window.toggleFormula = function (no) {
    fFilter.open.has(no) ? fFilter.open.delete(no) : fFilter.open.add(no);
    paintFList();
  };

  function filteredF() {
    const kw = fFilter.kw;
    return FM.map(c => ({ chapter: c.chapter, items: c.items.filter(it => {
      if (fFilter.chapter !== '全部' && c.chapter !== fFilter.chapter) return false;
      if (kw && !(it.name + it.latex.join(' ') + it.symbols + it.usage + it.src).includes(kw)) return false;
      return true;
    })})).filter(c => c.items.length);
  }
  function paintFList() {
    const area = document.getElementById('farea');
    const list = filteredF();
    const total = list.reduce((s, c) => s + c.items.length, 0);
    if (!total) { area.innerHTML = `<div class="empty">没有匹配的公式</div>`; return; }
    area.innerHTML = list.map(c => `
      <div class="fchapter">${esc(c.chapter)}<span class="fcount">${c.items.length}</span></div>
      ${c.items.map(it => {
        const open = fFilter.open.has(it.no);
        return `
        <div class="fcard ${open ? 'open' : ''}" onclick="toggleFormula('${it.no}')">
          <div class="fhead">
            <span class="fno">${it.no}</span>
            <span class="fname">${esc(it.name)}</span>
            <span class="fsrc">${esc(it.src)}</span>
          </div>
          <div class="fla">${it.latex.map(l => '$$' + l + '$$').join('')}</div>
          ${open ? `
            ${it.symbols ? `<div class="ffield"><span class="flabel">符号含义</span>${esc(it.symbols)}</div>` : ''}
            ${it.usage ? `<div class="ffield"><span class="flabel">怎么用</span>${esc(it.usage)}</div>` : ''}
          ` : `<div class="ftip">点击展开符号含义与用法</div>`}
        </div>`;
      }).join('')}`).join('');
    renderMath(area);
  }

  // 重置
  window.resetAll = function () {
    if (confirm('确定清空所有刷题记录和错题本吗？')) {
      ratings = {}; history = [];
      store.set('ratings', ratings); store.set('history', history);
      toast('已清空'); renderHome();
    }
  };

  // ---------- Android 物理返回键 / 右滑返回 ----------
  // 在非首页时返回主菜单，在首页时退出应用
  const CapApp = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.App;
  if (CapApp && CapApp.addListener) {
    CapApp.addListener('backButton', function () {
      if (currentView !== 'home') {
        goHome();
      } else {
        CapApp.exitApp();
      }
    });
  }

  // ---------- 水印 ----------
  const wm = document.createElement('div');
  wm.className = 'watermark';
  wm.textContent = '一只 🐷';
  document.body.appendChild(wm);

  // ---------- 启动 ----------
  renderHome();
})();
