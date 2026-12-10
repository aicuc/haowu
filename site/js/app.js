/**
 * 恰物 HaoWu (haowu.hicuc.com) — 前端交互与双模（即时点选 + 实时 AI 定制）控制器
 */
(function () {
  'use strict';

  var Catalog = window.HaowuCatalog;
  if (!Catalog) return;

  var STORAGE_SAVED_KEY = 'haowu_saved_ids_v1';
  var isProdDomain = /haowu\.hicuc\.com$/i.test(location.hostname);

  var LINK_CFG = {
    useServerGo: isProdDomain,
    apiBase: '',
    amazonTag: 'hicuc-20',
    jdUnionPrefix: ''
  };

  var I18N = {
    zh: {
      pageTitle: '恰物 HaoWu · 按状态与心愿直递 3 件好物',
      brandTitle: '恰物 · 好物直递',
      brandSub: '不刷屏 · 每次只递 3 件对症好物',
      standards: '严选标准',
      saved: '♡ 暂存',
      langSwitch: 'EN',
      eyebrow: '反群刷屏选品实验 · 三种找好物方式',
      heroHeading: '把真正有用的好东西，直接递给此刻需要的你',
      heroLead: '选一种切入视角，点一下你现在的状态，立刻筛出 3 件带硬指标与大实话提醒的好价商品。',
      schemePrefix: ['方案一', '方案二', '方案三'],
      budgetQuestion: '预算怎么安排？',
      aiPlaceholder: '或者直接输入一句话状态/心愿，如：熬夜写代码脖子僵、想在飘窗煮茶看雨…',
      aiBtn: '✦ AI 挑 3 件',
      aiLoading: 'AI 挑选中…',
      badgeCurated: '严选三联',
      badgeLocalQuery: '精准匹配',
      badgeAi: '✦ AI 定制处方',
      shuffle: '↻ 换一组',
      share: '🔗 分享这组',
      pricePrefix: '好价参考 ',
      specLabel: '✓ 硬标准',
      caveatLabel: '! 大实话',
      tipLabel: '💡 挑款贴士',
      btnJd: '京东看实时好价 ↗',
      btnTb: '淘宝搜好价 ↗',
      btnAmz: 'Amazon 比价 ↗',
      btnCopy: '复制搜券词',
      copiedKw: '已复制精准搜券词，打开淘宝/京东粘贴即可比价：',
      copiedShare: '已复制当前这组好物链接，可直接发给需要的朋友',
      savedAdded: '已加入暂存好物单',
      savedRemoved: '已从暂存单移除',
      savedEmpty: '还没有暂存的商品，点卡片右上角 ♡ 可先收进来慢慢比价。',
      savedModalTitle: '我的暂存好物单',
      stdModalTitle: '恰物四条选品铁律',
      footerNote: '恰物 HaoWu · 每件推荐均遵循「看硬参数 · 写清短板 · 跨平台自由比价」原则，价格以各平台实时活动页为准。',
      stdHtml: [
        '<li><strong>1. 按「人当下的状态」而非货架塞货</strong><p>不再让你在几百条杂乱优惠群消息里大海捞针，只围绕「今日爽感」「逆龄健康」「圆梦第一步」三个真实生活切面递物。</p></li>',
        '<li><strong>2. 必须有可核验的硬指标</strong><p>拒绝空洞营销词。护眼灯只看 Ra≥97 与 RG0，鱼油只看 rTG 与 ≥85% 纯度，二氧化碳表只认 NDIR 红外光学传感器。</p></li>',
        '<li><strong>3. 每件必写「一句大实话提醒」</strong><p>再好的东西也有边界与不适合的人。把噪音、尺寸、养护细节提前摊开讲明，合适再买不踩坑。</p></li>',
        '<li><strong>4. 克制每次只递 3 件 + 三平台自由比价</strong><p>同时给出京东、淘宝与 Amazon 精准型号检索入口，哪家有券、哪家物流快，由你自己一眼比定。</p></li>'
      ].join('')
    },
    en: {
      pageTitle: 'HaoWu · 3 Vetted Essentials Matched to Your State',
      brandTitle: 'HaoWu · Direct Picks',
      brandSub: 'Zero spam · Always 3 vetted picks at a time',
      standards: 'Standards',
      saved: '♡ Saved',
      langSwitch: '中文',
      eyebrow: 'Anti-Spam Curation Demo · 3 Intent Approaches',
      heroHeading: 'Deliver genuinely worthwhile gear straight to what you need today',
      heroLead: 'Pick an intent lens, tap your current state, and get 3 spec-verified essentials with honest caveats.',
      schemePrefix: ['Approach 1', 'Approach 2', 'Approach 3'],
      budgetQuestion: 'Preferred budget range?',
      aiPlaceholder: 'Or describe your state/wish in one line, e.g. "stiff neck after late coding" or "cozy rainy reading nook"...',
      aiBtn: '✦ AI Pick 3',
      aiLoading: 'Matching…',
      badgeCurated: 'Curated Triad',
      badgeLocalQuery: 'Smart Match',
      badgeAi: '✦ AI Bespoke Pick',
      shuffle: '↻ Next Set',
      share: '🔗 Share Set',
      pricePrefix: 'Ref ',
      specLabel: '✓ Hard Spec',
      caveatLabel: '! Honest Note',
      tipLabel: '💡 Buying Tip',
      btnJd: 'JD.com Deal ↗',
      btnTb: 'Taobao Deal ↗',
      btnAmz: 'Amazon Deal ↗',
      btnCopy: 'Copy Search',
      copiedKw: 'Copied precise search terms: ',
      copiedShare: 'Shareable link copied to clipboard!',
      savedAdded: 'Saved to your shortlist',
      savedRemoved: 'Removed from shortlist',
      savedEmpty: 'No saved items yet. Tap ♡ on any card to compare later.',
      savedModalTitle: 'My Saved Shortlist',
      stdModalTitle: '4 Vetting Principles',
      footerNote: 'HaoWu · Every recommendation pairs hard technical specs with an honest caveat so you never buy blind.',
      stdHtml: [
        '<li><strong>1. Matched to Human State, Not Cluttered Shelves</strong><p>Instead of dumping hundreds of random coupon links in group chats, we organize essentials around Instant Joy, Bio-Longevity, and Dream Starters.</p></li>',
        '<li><strong>2. Verifiable Hard Specs Only</strong><p>No marketing fluff—CRI Ra≥97 & RG0 for desk lamps, ≥90% rTG for Omega-3, and true optical NDIR sensors for CO2 monitors.</p></li>',
        '<li><strong>3. Mandatory Honest Caveat on Every Card</strong><p>Every product has trade-offs. We state weight, noise, or maintenance caveats upfront so you only buy what truly fits.</p></li>',
        '<li><strong>4. Strictly 3 Picks at a Time Across Platforms</strong><p>Compare across Amazon, JD, and Taobao directly without endless scrolling fatigue.</p></li>'
      ].join('')
    }
  };

  // Parse initial URL params
  var params = new URLSearchParams(location.search);
  var initMode = Catalog.MODE_MAP[params.get('mode')] ? params.get('mode') : 'joy';
  var initModeObj = Catalog.MODE_MAP[initMode];
  var initSubParam = params.get('sub');
  var initSub = initModeObj.subs.some(function (s) { return s.id === initSubParam; })
    ? initSubParam
    : initModeObj.subs[0].id;
  var initBudget = ['all', 'low', 'mid', 'high'].indexOf(params.get('budget')) >= 0
    ? params.get('budget')
    : 'all';
  var initQuery = (params.get('q') || '').trim();
  var initLang = params.get('lang') === 'en' ? 'en' : 'zh';

  var state = {
    lang: initLang,
    mode: initMode,
    sub: initSub,
    budget: initBudget,
    query: initQuery,
    batch: 0,
    aiOverride: null, // { query, summary, items }
    aiBusy: false,
    saved: loadSaved()
  };

  var activeAbort = null;
  var toastTimer = null;

  function $(id) {
    return document.getElementById(id);
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function loadSaved() {
    try {
      var raw = localStorage.getItem(STORAGE_SAVED_KEY);
      var arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr.filter(function (id) { return !!Catalog.ITEM_MAP[id]; }) : [];
    } catch (e) {
      return [];
    }
  }

  function persistSaved() {
    try {
      localStorage.setItem(STORAGE_SAVED_KEY, JSON.stringify(state.saved));
    } catch (e) {}
  }

  function syncUrl() {
    var u = new URL(location.href);
    u.searchParams.set('mode', state.mode);
    u.searchParams.set('sub', state.sub);
    if (state.budget !== 'all') u.searchParams.set('budget', state.budget);
    else u.searchParams.delete('budget');

    if (state.query) u.searchParams.set('q', state.query);
    else u.searchParams.delete('q');

    if (state.lang === 'en') u.searchParams.set('lang', 'en');
    else u.searchParams.delete('lang');

    try {
      history.replaceState(null, '', u.pathname + u.search);
    } catch (e) {}
  }

  function showToast(msg) {
    var el = $('toast');
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.hidden = true;
    }, 2600);
  }

  function copyText(txt, okMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(function () {
        showToast(okMsg);
      }).catch(function () {
        fallbackCopy(txt, okMsg);
      });
    } else {
      fallbackCopy(txt, okMsg);
    }
  }

  function fallbackCopy(txt, okMsg) {
    var ta = document.createElement('textarea');
    ta.value = txt;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch (e) {}
    document.body.removeChild(ta);
    showToast(okMsg);
  }

  function renderStaticCopy() {
    var t = I18N[state.lang];
    document.documentElement.lang = state.lang === 'en' ? 'en' : 'zh-CN';
    document.documentElement.setAttribute('data-mode', state.mode);
    document.title = t.pageTitle;

    $('brandTitle').textContent = t.brandTitle;
    $('brandSub').textContent = t.brandSub;
    $('lblStandards').textContent = t.standards;
    $('lblSaved').textContent = t.saved;
    $('btnLang').textContent = t.langSwitch;
    $('heroEyebrow').textContent = t.eyebrow;
    $('heroHeading').textContent = t.heroHeading;
    $('heroLead').textContent = t.heroLead;
    $('budgetQuestion').textContent = t.budgetQuestion;
    $('aiInput').placeholder = t.aiPlaceholder;
    $('aiSubmitText').textContent = state.aiBusy ? t.aiLoading : t.aiBtn;
    $('aiSubmitBtn').disabled = state.aiBusy;
    $('lblShare').textContent = t.share;
    $('footerNote').textContent = t.footerNote;
    $('stdModalTitle').textContent = t.stdModalTitle;
    $('stdModalBody').innerHTML = '<ul class="std-list">' + t.stdHtml + '</ul>';
    $('savedModalTitle').textContent = t.savedModalTitle;
    $('amzDisclosure').hidden = state.lang !== 'en';
    $('savedCount').textContent = String(state.saved.length);
    $('aiClearBtn').hidden = !state.query && !$('aiInput').value.trim();
  }

  function renderControls() {
    var t = I18N[state.lang];
    var modeObj = Catalog.MODE_MAP[state.mode];

    // 1. Mode Tabs
    $('modeTabs').innerHTML = Catalog.MODES.map(function (m, idx) {
      var isAct = m.id === state.mode;
      var title = state.lang === 'en' ? m.en : m.zh;
      return (
        '<button type="button" role="tab" aria-selected="' + (isAct ? 'true' : 'false') + '" ' +
        'class="mode-tab' + (isAct ? ' active' : '') + '" data-mode="' + m.id + '">' +
          '<span class="mode-tab-icon" aria-hidden="true">' + m.icon + '</span>' +
          '<span class="mode-tab-text">' +
            '<span class="mode-tab-scheme">' + escapeHtml(t.schemePrefix[idx]) + '</span>' +
            '<span class="mode-tab-title">' + escapeHtml(title) + '</span>' +
          '</span>' +
        '</button>'
      );
    }).join('');

    $('modeTabs').querySelectorAll('.mode-tab').forEach(function (btn) {
      btn.onclick = function () {
        var nextMode = btn.getAttribute('data-mode');
        if (nextMode === state.mode && !state.query) return;
        state.mode = nextMode;
        state.sub = Catalog.MODE_MAP[nextMode].subs[0].id;
        state.batch = 0;
        state.query = '';
        state.aiOverride = null;
        $('aiInput').value = '';
        if (activeAbort) { activeAbort.abort(); activeAbort = null; state.aiBusy = false; }
        updateAll();
      };
    });

    // 2. Mode Banner & Sister Link
    $('modeTagline').textContent = state.lang === 'en' ? modeObj.taglineEn : modeObj.taglineZh;
    var sis = $('sisterLink');
    sis.href = modeObj.sisterUrl + (state.lang === 'en' ? '?lang=en' : '');
    sis.textContent = state.lang === 'en' ? modeObj.sisterEn : modeObj.sisterZh;
    $('subQuestion').textContent = state.lang === 'en' ? modeObj.questionEn : modeObj.questionZh;

    // 3. Sub-intent Chips
    $('subChips').innerHTML = modeObj.subs.map(function (s) {
      var isAct = !state.query && s.id === state.sub;
      var label = state.lang === 'en' ? s.en : s.zh;
      return (
        '<button type="button" role="radio" aria-checked="' + (isAct ? 'true' : 'false') + '" ' +
        'class="sub-chip' + (isAct ? ' active' : '') + '" data-sub="' + s.id + '">' +
          '<span aria-hidden="true">' + s.icon + '</span>' +
          '<span>' + escapeHtml(label) + '</span>' +
        '</button>'
      );
    }).join('');

    $('subChips').querySelectorAll('.sub-chip').forEach(function (btn) {
      btn.onclick = function () {
        state.sub = btn.getAttribute('data-sub');
        state.batch = 0;
        state.query = '';
        state.aiOverride = null;
        $('aiInput').value = '';
        if (activeAbort) { activeAbort.abort(); activeAbort = null; state.aiBusy = false; }
        updateAll();
      };
    });

    // 4. Budget Chips
    $('budgetChips').innerHTML = Catalog.BUDGETS.map(function (b) {
      var isAct = b.id === state.budget;
      var label = state.lang === 'en' ? b.en : b.zh;
      return (
        '<button type="button" role="radio" aria-checked="' + (isAct ? 'true' : 'false') + '" ' +
        'class="budget-chip' + (isAct ? ' active' : '') + '" data-budget="' + b.id + '">' +
          escapeHtml(label) +
        '</button>'
      );
    }).join('');

    $('budgetChips').querySelectorAll('.budget-chip').forEach(function (btn) {
      btn.onclick = function () {
        state.budget = btn.getAttribute('data-budget');
        state.batch = 0;
        state.aiOverride = null;
        updateAll();
        if (state.query) requestAiRecommend(state.query);
      };
    });
  }

  function renderResults() {
    var t = I18N[state.lang];
    var rec;

    if (state.aiOverride && state.aiOverride.query === state.query && state.aiOverride.lang === state.lang && state.aiOverride.budget === state.budget) {
      rec = {
        source: 'ai-live',
        batchIndex: 0,
        totalBatches: 1,
        summary: state.aiOverride.summary,
        items: state.aiOverride.items
      };
    } else {
      rec = Catalog.recommend({
        mode: state.mode,
        sub: state.sub,
        budget: state.budget,
        query: state.query,
        batch: state.batch,
        lang: state.lang
      });
    }

    var badge = $('sourceBadge');
    if (rec.source === 'ai-live') {
      badge.textContent = t.badgeAi;
      badge.classList.add('is-ai');
    } else if (rec.source === 'local-match') {
      badge.textContent = t.badgeLocalQuery;
      badge.classList.add('is-ai');
    } else {
      badge.textContent = t.badgeCurated;
      badge.classList.remove('is-ai');
    }

    $('resultsSummary').textContent = rec.summary;

    var shuffleLbl = t.shuffle;
    if (rec.totalBatches > 1) {
      shuffleLbl += ' (' + (rec.batchIndex + 1) + '/' + rec.totalBatches + ')';
    }
    $('lblShuffle').textContent = shuffleLbl;

    $('cardsGrid').innerHTML = rec.items.map(function (it) {
      var links = Catalog.buildLinks(it, LINK_CFG);
      var isSaved = state.saved.indexOf(it.id) >= 0;
      var copyKw = state.lang === 'en' ? it.amzKw : it.tbKw;

      // In English mode, put Amazon primary; in Chinese mode, put JD + Taobao primary and Amazon secondary
      var actionsHtml;
      if (state.lang === 'en') {
        actionsHtml =
          '<div class="shop-actions">' +
            '<div class="shop-primary-row">' +
              '<a class="shop-btn shop-jd" style="background:#1f2937;grid-column:span 2" href="' + escapeHtml(links.amz) + '" target="_blank" rel="noopener sponsored">' + escapeHtml(t.btnAmz) + '</a>' +
            '</div>' +
            '<div class="shop-secondary-row">' +
              '<a class="shop-btn shop-amz" href="' + escapeHtml(links.jd) + '" target="_blank" rel="noopener sponsored">' + escapeHtml(t.btnJd) + '</a>' +
              '<a class="shop-btn shop-amz" href="' + escapeHtml(links.tb) + '" target="_blank" rel="noopener sponsored">' + escapeHtml(t.btnTb) + '</a>' +
              '<button type="button" class="copy-kw-btn" data-kw="' + escapeHtml(copyKw) + '">' + escapeHtml(t.btnCopy) + '</button>' +
            '</div>' +
          '</div>';
      } else {
        actionsHtml =
          '<div class="shop-actions">' +
            '<div class="shop-primary-row">' +
              '<a class="shop-btn shop-jd" href="' + escapeHtml(links.jd) + '" target="_blank" rel="noopener sponsored">' + escapeHtml(t.btnJd) + '</a>' +
              '<a class="shop-btn shop-tb" href="' + escapeHtml(links.tb) + '" target="_blank" rel="noopener sponsored">' + escapeHtml(t.btnTb) + '</a>' +
            '</div>' +
            '<div class="shop-secondary-row">' +
              '<a class="shop-btn shop-amz" href="' + escapeHtml(links.amz) + '" target="_blank" rel="noopener sponsored">' + escapeHtml(t.btnAmz) + '</a>' +
              '<button type="button" class="copy-kw-btn" data-kw="' + escapeHtml(copyKw) + '">' + escapeHtml(t.btnCopy) + '</button>' +
            '</div>' +
          '</div>';
      }

      return (
        '<article class="good-card" data-id="' + escapeHtml(it.id) + '">' +
          '<div>' +
            '<div class="card-top">' +
              '<span class="role-pill">' + escapeHtml(it.role) + '</span>' +
              '<div class="card-top-right">' +
                '<span class="price-tag">' + escapeHtml(t.pricePrefix + it.price) + '</span>' +
                '<button type="button" class="save-btn' + (isSaved ? ' saved' : '') + '" data-save="' + escapeHtml(it.id) + '" aria-label="Save">' +
                  (isSaved ? '♥' : '♡') +
                '</button>' +
              '</div>' +
            '</div>' +
            '<div class="card-title-row">' +
              '<span class="item-emblem" aria-hidden="true">' + it.emoji + '</span>' +
              '<h3 class="card-title">' + escapeHtml(it.title) + '</h3>' +
            '</div>' +
            '<p class="card-why">' + escapeHtml(it.why) + '</p>' +
            '<div class="meta-box">' +
              '<div class="meta-line meta-spec"><span class="meta-badge">' + escapeHtml(t.specLabel) + '</span><span>' + escapeHtml(it.spec) + '</span></div>' +
              '<div class="meta-line meta-caveat"><span class="meta-badge">' + escapeHtml(t.caveatLabel) + '</span><span>' + escapeHtml(it.caveat) + '</span></div>' +
              (state.lang === 'zh' && it.dealTip
                ? '<div class="meta-line meta-tip"><span class="meta-badge">' + escapeHtml(t.tipLabel) + '</span><span>' + escapeHtml(it.dealTip) + '</span></div>'
                : '') +
            '</div>' +
          '</div>' +
          actionsHtml +
        '</article>'
      );
    }).join('');

    // Bind Save buttons
    $('cardsGrid').querySelectorAll('[data-save]').forEach(function (btn) {
      btn.onclick = function () {
        var id = btn.getAttribute('data-save');
        var idx = state.saved.indexOf(id);
        if (idx >= 0) {
          state.saved.splice(idx, 1);
          showToast(t.savedRemoved);
        } else {
          state.saved.unshift(id);
          showToast(t.savedAdded);
        }
        persistSaved();
        $('savedCount').textContent = String(state.saved.length);
        renderResults();
      };
    });

    // Bind Copy Keyword buttons
    $('cardsGrid').querySelectorAll('.copy-kw-btn').forEach(function (btn) {
      btn.onclick = function () {
        var kw = btn.getAttribute('data-kw');
        copyText(kw, t.copiedKw + kw);
      };
    });
  }

  function renderSavedModal() {
    var t = I18N[state.lang];
    var wrap = $('savedListWrap');
    if (!state.saved.length) {
      wrap.innerHTML = '<p style="margin:0;color:var(--ink-muted);font-size:13.5px">' + escapeHtml(t.savedEmpty) + '</p>';
      return;
    }

    wrap.innerHTML = state.saved.map(function (id) {
      var raw = Catalog.ITEM_MAP[id];
      if (!raw) return '';
      var dec = Catalog.decorateItem(raw, 0, 'all', state.lang);
      var links = Catalog.buildLinks(dec, LINK_CFG);
      return (
        '<div class="saved-row">' +
          '<div class="saved-row-info">' +
            '<strong>' + raw.emoji + ' ' + escapeHtml(dec.title) + '</strong>' +
            '<small>' + escapeHtml(t.pricePrefix + dec.price + ' · ' + dec.spec) + '</small>' +
          '</div>' +
          '<div class="saved-row-links">' +
            '<a class="saved-mini-a" style="background:var(--jd-color)" href="' + escapeHtml(links.jd) + '" target="_blank" rel="noopener sponsored">京东</a>' +
            '<a class="saved-mini-a" style="background:var(--tb-color)" href="' + escapeHtml(links.tb) + '" target="_blank" rel="noopener sponsored">淘宝</a>' +
            '<a class="saved-mini-a" style="background:#374151" href="' + escapeHtml(links.amz) + '" target="_blank" rel="noopener sponsored">AMZ</a>' +
            '<button type="button" class="saved-del" data-rm="' + escapeHtml(id) + '" title="Remove">✕</button>' +
          '</div>' +
        '</div>'
      );
    }).join('');

    wrap.querySelectorAll('[data-rm]').forEach(function (btn) {
      btn.onclick = function () {
        var id = btn.getAttribute('data-rm');
        state.saved = state.saved.filter(function (x) { return x !== id; });
        persistSaved();
        $('savedCount').textContent = String(state.saved.length);
        renderSavedModal();
        renderResults();
      };
    });
  }

  /**
   * 尝试请求服务端实时 AI 定制选品接口 (/api/recommend)。
   * 若在纯静态环境（如 GitHub Pages）无后端接口或超时，保持本地即时匹配结果零报错降级。
   */
  function requestAiRecommend(queryText) {
    if (!queryText) return;
    if (location.protocol === 'file:') return;

    if (activeAbort) activeAbort.abort();
    var ctrl = new AbortController();
    activeAbort = ctrl;
    state.aiBusy = true;
    renderStaticCopy();

    var timer = setTimeout(function () { ctrl.abort(); }, 10000);

    fetch('/api/recommend', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        query: queryText,
        mode: state.mode,
        budget: state.budget,
        lang: state.lang
      }),
      signal: ctrl.signal
    })
      .then(function (res) {
        if (!res.ok) throw new Error('status_' + res.status);
        return res.json();
      })
      .then(function (data) {
        clearTimeout(timer);
        if (!data || !Array.isArray(data.picks) || data.picks.length === 0) return;

        var decorated = [];
        data.picks.slice(0, 3).forEach(function (p, idx) {
          var raw = Catalog.ITEM_MAP[p.id];
          if (!raw) return;
          var d = Catalog.decorateItem(raw, idx, state.budget, state.lang);
          if (p.reason && String(p.reason).trim()) {
            d.why = String(p.reason).trim();
          }
          if (p.role && String(p.role).trim()) {
            d.role = String(p.role).trim();
          }
          decorated.push(d);
        });

        if (decorated.length > 0) {
          if (data.suggestedMode && Catalog.MODE_MAP[data.suggestedMode]) {
            state.mode = data.suggestedMode;
          }
          state.aiOverride = {
            query: queryText,
            lang: state.lang,
            budget: state.budget,
            summary: data.summary || ('围绕「' + queryText + '」为你定制的 3 件好物：'),
            items: decorated
          };
          updateAll();
        }
      })
      .catch(function () {
        // Silent graceful fallback to instant local recommendation
      })
      .finally(function () {
        clearTimeout(timer);
        if (activeAbort === ctrl) activeAbort = null;
        state.aiBusy = false;
        renderStaticCopy();
      });
  }

  function updateAll() {
    syncUrl();
    renderStaticCopy();
    renderControls();
    renderResults();
  }

  function bindGlobalEvents() {
    // AI form submit
    $('aiForm').onsubmit = function (ev) {
      ev.preventDefault();
      var q = $('aiInput').value.trim();
      if (!q) {
        state.query = '';
        state.aiOverride = null;
        updateAll();
        return;
      }
      state.query = q;
      state.batch = 0;
      state.aiOverride = null;
      updateAll();
      requestAiRecommend(q);
    };

    $('aiInput').oninput = function () {
      $('aiClearBtn').hidden = !$('aiInput').value.trim() && !state.query;
    };

    $('aiClearBtn').onclick = function () {
      $('aiInput').value = '';
      state.query = '';
      state.batch = 0;
      state.aiOverride = null;
      if (activeAbort) { activeAbort.abort(); activeAbort = null; state.aiBusy = false; }
      updateAll();
    };

    // Shuffle next batch
    $('btnShuffle').onclick = function () {
      state.aiOverride = null;
      state.batch += 1;
      renderResults();
    };

    // Share current combination
    $('btnShare').onclick = function () {
      syncUrl();
      copyText(location.href, I18N[state.lang].copiedShare);
    };

    // Language switch
    $('btnLang').onclick = function () {
      state.lang = state.lang === 'en' ? 'zh' : 'en';
      state.aiOverride = null;
      updateAll();
      if (state.query) requestAiRecommend(state.query);
    };

    // Modals
    $('btnStandards').onclick = function () {
      $('standardsModal').hidden = false;
    };

    $('btnSaved').onclick = function () {
      renderSavedModal();
      $('savedModal').hidden = false;
    };

    document.querySelectorAll('[data-close]').forEach(function (btn) {
      btn.onclick = function () {
        var target = $(btn.getAttribute('data-close'));
        if (target) target.hidden = true;
      };
    });

    ['standardsModal', 'savedModal'].forEach(function (mid) {
      var el = $(mid);
      if (!el) return;
      el.onclick = function (ev) {
        if (ev.target === el) el.hidden = true;
      };
    });

    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape') {
        $('standardsModal').hidden = true;
        $('savedModal').hidden = true;
      }
    });
  }

  // Initialize
  if (state.query) {
    $('aiInput').value = state.query;
  }
  bindGlobalEvents();
  updateAll();
  if (state.query) {
    requestAiRecommend(state.query);
  }
})();
