/* موقع شركة الأفكار الناجحة التجارية: يرسم الصفحات الثماني من js/content.js ويحرّكها */
(function () {
  'use strict';
  var C = window.CORP, D = document, root = D.documentElement, body = D.body, main = D.getElementById('view'), mainEl = D.getElementById('main');
  var fine = window.matchMedia && matchMedia('(hover: hover) and (pointer: fine)').matches;
  function isLight() { return root.getAttribute('data-mode') === 'light'; }
  function clamp(v, a, b) { return Math.max(a == null ? 0 : a, Math.min(b == null ? 1 : b, v)); }
  var calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- أدوات ---------- */
  /* «+5 مليون»: علامة الزائد تبقى قبل الرقم في السطر العربي */
  function fix(t) { return ('' + t).replace(/\+(\d[\d.,]*)/g, '\u2066+$1\u2069'); }
  function el(tag, cls, text) { var e = D.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = fix(text); return e; }
  function add(p) { for (var i = 1; i < arguments.length; i++) if (arguments[i]) p.appendChild(arguments[i]); return p; }
  function svg(html, cls) { var s = el('span', cls); s.innerHTML = html; return s.firstChild; }
  var DOT = '<svg viewBox="276 351 125 162" aria-hidden="true"><use href="#dotp"/></svg>';
  var DOTS3 = '<svg viewBox="0 0 398 166" aria-hidden="true"><use href="#dots3"/></svg>';
  var NDOT = '<svg viewBox="213 141 626 797" aria-hidden="true"><use href="#bigdot" fill="url(#gr-ink)"/><use href="#bigdot" fill="url(#gr-sheen)" opacity=".3"/><use href="#bigdot" fill="none" stroke="url(#gr-gold)" stroke-width="10"/></svg>';
  var GDOT = '<svg viewBox="213 141 626 797" aria-hidden="true"><use href="#bigdot" fill="url(#gr-gold)"/><use href="#bigdot" fill="url(#gr-sheen)"/><use href="#bigdot" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="6"/></svg>';
  var RING = '<svg class="ring" viewBox="213 141 626 797" aria-hidden="true"><use href="#bigdot" fill="none" stroke="url(#gr-gold)" stroke-width="5"/></svg>';
  var IC = {
    sun: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.600 5.600l1.400 1.400M17 17l1.400 1.400M5.600 18.400L7 17M17 7l1.400-1.400"/></svg>',
    moon: '<svg viewBox="0 0 24 24"><path d="M20 14.500A8 8 0 0 1 9.500 4a7 7 0 1 0 10.500 10.500z"/></svg>',
    menu: '<svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    x: '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    up: '<svg viewBox="0 0 24 24"><path d="M12 19V5M6 11l6-6 6 6"/></svg>',
    wa: '<svg viewBox="0 0 24 24"><path d="M12 2.500a9.400 9.400 0 0 0-8.100 14.200L2.500 21.500l4.900-1.300A9.400 9.400 0 1 0 12 2.500zm0 1.700a7.700 7.700 0 1 1-4 14.300l-.300-.200-2.800.700.800-2.700-.200-.300A7.700 7.700 0 0 1 12 4.200zM8.900 7.600c-.200 0-.500.100-.700.400-.300.300-1 1-1 2.300s1 2.700 1.100 2.900c.100.200 1.900 3 4.700 4.100 2.300.900 2.800.700 3.300.700.500-.100 1.600-.700 1.800-1.300.200-.600.200-1.200.200-1.300-.100-.100-.300-.200-.600-.300l-1.900-.900c-.300-.100-.500-.200-.700.100l-.900 1.100c-.100.200-.300.200-.600.100-.300-.200-1.200-.500-2.300-1.400-.800-.700-1.400-1.700-1.600-2-.200-.300 0-.400.100-.600l.400-.500.300-.500c.100-.200 0-.300 0-.500l-.900-2.100c-.200-.400-.400-.400-.600-.400h-.100z"/></svg>'
  };

  /* أيقونات البطاقات: خطوط ذهبية بسيطة داخل مربع، تُختار من عنوان البطاقة */
  var I2 = {
    fork: '<path d="M7 3v7a2 2 0 0 0 2 2v9M5 3v5M9 3v5M16 21v-7M16 14c-1.700 0-3-2.200-3-5.500S14.300 3 16 3v11z"/>',
    drop: '<path d="M12 3.500c3.500 4 5.500 6.900 5.500 9.500a5.500 5.500 0 0 1-11 0c0-2.600 2-5.500 5.500-9.500z"/><path d="M9.500 13.500a2.500 2.500 0 0 0 2.500 2.500"/>',
    meal: '<path d="M4 12h16a8 8 0 0 1-16 0zM3 20h18M9 7c0-1 1-1 1-2s-1-1-1-2M13 7c0-1 1-1 1-2s-1-1-1-2"/>',
    basket: '<path d="M3.500 10h17l-1.600 8.200a2 2 0 0 1-2 1.600H7.100a2 2 0 0 1-2-1.600L3.500 10zM8 10l3-6M16 10l-3-6M9.500 13.500v3M14.500 13.500v3"/>',
    kaaba: '<path d="M4 8l8-3.500L20 8v10.500L12 21l-8-2.500V8zM4 11.500l8 2.500 8-2.500M12 21v-7"/>',
    truck: '<path d="M2.500 6.500h11v10h-11zM13.500 10h4l3 3.200v3.300h-7M6.500 19a1.800 1.800 0 1 0 0-3.600 1.800 1.800 0 0 0 0 3.600zM17 19a1.800 1.800 0 1 0 0-3.600 1.800 1.800 0 0 0 0 3.600z"/>',
    heart: '<path d="M12 20s-7-4.300-7-9.700A3.800 3.800 0 0 1 12 8a3.800 3.800 0 0 1 7 2.300C19 15.700 12 20 12 20z"/>',
    shield: '<path d="M12 3l7.500 2.800v5.400c0 4.600-3.100 7.900-7.500 9.800-4.400-1.900-7.500-5.200-7.500-9.800V5.800L12 3z"/><path d="M8.800 12l2.300 2.300 4.200-4.500"/>',
    award: '<circle cx="12" cy="9.500" r="5.500"/><path d="M8.500 14l-1.500 7 5-2.600 5 2.600-1.500-7"/>',
    clock: '<circle cx="12" cy="12" r="8.500"/><path d="M12 7v5l3.300 2"/>',
    bank: '<path d="M3 9.500L12 4l9 5.500M5 10v7.500M9.700 10v7.500M14.300 10v7.500M19 10v7.500M3 20h18"/>',
    gift: '<path d="M4 11h16v9.500H4zM3 7.500h18V11H3zM12 7.500v13M12 7.500C10 7.500 8 6.500 8 5a2 2 0 0 1 4 0v2.500zM12 7.500c2 0 4-1 4-2.500a2 2 0 0 0-4 0"/>',
    doc: '<path d="M6 3h8.500L19 7.500V21H6zM14 3v5h5M9 12.500h7M9 16h7"/>',
    eye: '<path d="M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12z"/><circle cx="12" cy="12" r="3"/>',
    flag: '<path d="M5 21V4M5 4.500c5-2.500 7 2.500 13 0v9c-6 2.500-8-2.500-13 0"/>',
    car: '<path d="M4 16.500v-4l2-5.500h12l2 5.500v4M4 12.500h16M3 16.500h18v2.500H3zM7.500 14.500h.100M16.500 14.500h.100M8 4c0-1 1-1 1-2M12 4c0-1 1-1 1-2M16 4c0-1 1-1 1-2"/>',
    building: '<path d="M5 21V4.500h9V21M14 9.500h5V21M3 21h18M8 8h3M8 11.500h3M8 15h3M16.500 13v.100M16.500 16.500v.100"/>',
    flower: '<circle cx="12" cy="9" r="2.200"/><path d="M12 6.800c0-2.600-3.600-2.600-3.600-.300 0 1.500 1.400 1.900 1.400 1.900M12 6.800c0-2.600 3.600-2.600 3.600-.300 0 1.500-1.400 1.900-1.400 1.900M9.800 9.300C7.200 9.300 7.200 13 9.500 13c1.500 0 2-1.800 2-1.800M14.200 9.300c2.600 0 2.600 3.700.300 3.700-1.500 0-2-1.800-2-1.800M12 11.200V21M12 17c-2.500 0-4-1.500-4-3.500M12 19c2.500 0 4-1.500 4-3.500"/>',
    hall: '<path d="M3 21h18M5 21V10.500a7 7 0 0 1 14 0V21M9.500 21v-5.500a2.500 2.500 0 0 1 5 0V21M12 3.500V2"/>',
    book: '<path d="M4 5.500C6.500 4 9.500 4 12 5.500v14C9.500 18 6.500 18 4 19.500v-14zM20 5.500C17.500 4 14.500 4 12 5.500v14c2.500-1.500 5.500-1.500 8 0v-14z"/>',
    umbrella: '<path d="M3 12.500a9 9 0 0 1 18 0H3zM12 3.500V2.500M12 12.500V19a2 2 0 0 0 4 0"/>',
    camera: '<path d="M3.500 8h3.200L8.500 5.500h7L17.300 8h3.200v11h-17z"/><circle cx="12" cy="13.200" r="3.300"/>',
    snow: '<path d="M12 2.500v19M3.800 7.200l16.400 9.600M20.200 7.200L3.800 16.800M9.500 4l2.500 2.200L14.500 4M9.500 20l2.500-2.200 2.500 2.200"/>',
    store: '<path d="M3 20.500V9l9-5 9 5v11.500M7 20.500v-7h10v7M7 16.500h10"/>',
    users: '<circle cx="9" cy="8.500" r="3.200"/><path d="M3 20c0-3.500 2.700-5.500 6-5.500s6 2 6 5.500M16 5.500a3 3 0 0 1 0 6M17.500 14.800c2.200.600 3.500 2.400 3.500 5.200"/>',
    phone: '<path d="M6.500 3.500h3l1.500 4-2 1.500a11 11 0 0 0 6 6l1.500-2 4 1.500v3a2 2 0 0 1-2 2A15.500 15.500 0 0 1 4.500 5.500a2 2 0 0 1 2-2z"/>',
    mail: '<path d="M3.500 6h17v12h-17zM3.500 7l8.500 6.500L20.500 7"/>',
    pin: '<path d="M12 21s6.500-6 6.500-11a6.500 6.500 0 0 0-13 0c0 5 6.500 11 6.500 11z"/><circle cx="12" cy="10" r="2.400"/>',
    star: '<path d="M12 3.500l2.600 5.400 5.900.800-4.300 4.100 1.100 5.800L12 16.800l-5.300 2.800 1.100-5.800-4.300-4.100 5.900-.800L12 3.500z"/>'
  };
  var IKEY = [['إفطار', 'fork'], ['البرادات', 'snow'], ['سقيا', 'drop'], ['السقيا', 'drop'], ['السلال', 'basket'], ['سلال', 'basket'], ['المصاحف', 'book'], ['المظلات', 'umbrella'], ['التوثيق', 'camera'], ['الحج', 'kaaba'], ['شاحنات', 'truck'], ['النقل', 'truck'], ['ثلاجات', 'snow'], ['مستودعات', 'store'], ['دائم', 'users'], ['الوجبات', 'meal'],
    ['خدمة ضيوف', 'heart'], ['الأمانة', 'shield'], ['الإتقان', 'award'], ['السرعة', 'clock'], ['الجمعيات', 'heart'], ['الأوقاف', 'bank'], ['المحسنون', 'gift'], ['تقرير', 'doc'], ['رؤيتنا', 'eye'], ['رسالتنا', 'flag'], ['مغاسل', 'car'], ['العقارات', 'building'], ['ورد', 'flower'], ['قاعة', 'hall'], ['الجوال', 'phone'], ['البريد', 'mail'], ['المقر', 'pin'], ['للجهات', 'bank']];
  function icoFor(t) { for (var i = 0; i < IKEY.length; i++) if (t.indexOf(IKEY[i][0]) >= 0) return IKEY[i][1]; return 'star'; }
  function ico(name) { var s = el('span', 'ico vdot'); s.setAttribute('aria-hidden', 'true'); s.innerHTML = GDOT + '<svg class="ill" viewBox="0 0 24 24">' + (I2[name] || I2.star) + '</svg>'; return s; }
  var NOJOIN = 'اأإآدذرزوؤءةى';
  function kword(w) { if (w.length < 5 || /[^\u0621-\u063a\u0641-\u064a]/.test(w)) return w; for (var i = w.length - 2; i >= 2; i--) { var c = w.charAt(i), n = w.charAt(i + 1); if (NOJOIN.indexOf(c) < 0 && !(c === 'ل' && 'اأإآ'.indexOf(n) >= 0)) return w.slice(0, i + 1) + 'ــ' + w.slice(i + 1); } return w; }
  /* كشيدة للعناوين فقط: كلمة واحدة من كل كلمتين صالحتين، والنص الأصلي يبقى في aria-label */
  function kash(t) { var k = 0; return ('' + t).split(' ').map(function (w) { var r = kword(w); if (r !== w && (k++ % 2 === 0)) return r; return w; }).join(' '); }
  function title(tag, text, cls) { var h = el(tag, cls, kash(text)); h.setAttribute('aria-label', text); return h; }
  function arrow(ext) { return el('span', 'ar', ext ? '↗' : '←'); }

  /* ---------- الروابط والتنقل ---------- */
  var ROUTES = Object.keys(C.pages), cur = null, pendingAnchor = null;
  function link(a, target) {                    /* target: 'route' أو 'route:anchor' أو '@anchor' */
    if (target.charAt(0) === '@') { a.href = '#' + (cur || 'home'); a.addEventListener('click', function (e) { e.preventDefault(); toAnchor(target.slice(1)); }); return a; }
    var p = target.split(':'); a.href = '#' + p[0];
    a.addEventListener('click', function (e) { e.preventDefault(); go(p[0], p[1]); });
    return a;
  }
  function btn(label, target, kind, ext) { var a = el('a', 'btn' + (kind === 'gold' ? ' btn--gold' : '')); add(a, el('span', '', label), arrow(ext)); if (ext) { a.href = target; a.target = '_blank'; a.rel = 'noopener'; } else link(a, target); return a; }
  function tlink(label, target, ext) { var a = el('a', 'tlink'); add(a, el('span', '', label), arrow(ext)); if (ext) { a.href = target; a.target = '_blank'; a.rel = 'noopener'; } else link(a, target); return a; }
  function waUrl(text) { return C.wa + '?text=' + encodeURIComponent(text || C.waText); }
  function toAnchor(id) { var t = D.getElementById('s-' + id); if (t) t.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' }); }
  var veil = D.getElementById('veil');
  function go(r, anchor, instant) {
    if (ROUTES.indexOf(r) < 0) r = 'home';
    D.getElementById('nav').classList.remove('open');
    if (r === cur) { if (anchor) toAnchor(anchor); else window.scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' }); return; }
    pendingAnchor = anchor || null;
    var swap = function () { render(r); try { if (location.hash.slice(1) !== r && !(r === 'home' && !location.hash)) history.replaceState(null, '', '#' + r); } catch (e) { location.hash = r; }
      window.scrollTo(0, 0); if (pendingAnchor) setTimeout(function () { toAnchor(pendingAnchor); pendingAnchor = null; }, 60); };
    if (instant || calm) { swap(); return; }
    veil.classList.add('on'); setTimeout(function () { swap(); setTimeout(function () { veil.classList.remove('on'); }, 220); }, 480);
  }
  window.addEventListener('hashchange', function () { var r = location.hash.slice(1) || 'home'; if (r !== cur && ROUTES.indexOf(r) >= 0) go(r); });

  /* ---------- الترويسة والتذييل ---------- */
  var nav = D.getElementById('nav');
  C.nav.forEach(function (n) { var a = el('a', '', n[1]); a.dataset.r = n[0]; link(a, n[0]); nav.appendChild(a); });
  (function () { var a = el('a', 'm-only', C.quote); a.dataset.r = 'request'; link(a, 'request'); nav.appendChild(a); var b = el('a', 'm-only', C.login + ' ↗'); b.href = C.loginUrl; b.target = '_blank'; b.rel = 'noopener'; nav.appendChild(b); })();
  var tools = D.getElementById('tools');
  (function () {
    var lg = el('a', 'login', C.login + ' ↗'); lg.href = C.loginUrl; lg.target = '_blank'; lg.rel = 'noopener';
    var q = btn(C.quote, 'request', 'gold'); q.classList.add('btn--sm');
    var th = el('button', 'tbtn'); th.type = 'button';
    function paint() { var light = root.getAttribute('data-mode') === 'light'; th.innerHTML = light ? IC.moon : IC.sun; th.setAttribute('aria-label', light ? 'المظهر الداكن' : 'المظهر الفاتح'); }
    th.addEventListener('click', function () { var m = root.getAttribute('data-mode') === 'light' ? 'dark' : 'light'; root.setAttribute('data-mode', m); try { localStorage.setItem('afkar-corp-theme', m); } catch (e) {} paint(); themeChanged(); }); paint();
    var mb = el('button', 'tbtn'); mb.type = 'button'; mb.id = 'menu-btn'; mb.innerHTML = IC.menu; mb.setAttribute('aria-label', 'القائمة'); mb.setAttribute('aria-expanded', 'false');
    mb.addEventListener('click', function () { var o = nav.classList.toggle('open'); mb.setAttribute('aria-expanded', o ? 'true' : 'false'); mb.innerHTML = o ? IC.x : IC.menu; });
    add(tools, lg, q, th, mb);
  })();
  (function () {
    var into = D.getElementById('end-in'), f = D.getElementById('foot'), b = el('div'), c = el('div'), d = el('div');
    var e = el('span', 'eyebrow'); e.innerHTML = DOTS3; e.appendChild(el('span', '', C.name));
    var h = el('h2', 'gt', C.tagline); h.setAttribute('data-drift', '-1');
    var r = el('div', 'btn-row reveal'); add(r, btn(C.quote, 'request', 'gold'), btn('واتساب \u2066' + C.phone + '\u2069', waUrl(), '', true));
    var de = el('div', 'details reveal'), t = el('a', 'num', C.phone), m = el('a', 'num', C.email); t.href = 'tel:' + C.tel; m.href = 'mailto:' + C.email; add(de, t, m);
    add(into, e, h, el('p', 'lead', C.footText), r, de, el('p', 'lead', C.address));
    var u1 = el('ul'); C.nav.concat([['request', C.quote]]).forEach(function (n) { var li = el('li'), x = el('a', '', n[1]); link(x, n[0]); add(u1, add(li, x)); }); add(b, el('h3', '', 'روابط سريعة'), u1);
    var u2 = el('ul'); C.footServices.forEach(function (n) { var li = el('li'), x = el('a', '', n[0]); link(x, 'services:' + n[1]); add(u2, add(li, x)); }); add(c, el('h3', '', 'خدماتنا'), u2);
    var u3 = el('ul'), t2 = el('a', 'num', C.phone), m2 = el('a', '', C.email), w = el('a', '', 'واتساب ↗'), lg = el('a', '', C.login + ' ↗'); t2.href = 'tel:' + C.tel; m2.href = 'mailto:' + C.email; w.href = waUrl(); w.target = '_blank'; w.rel = 'noopener'; lg.href = C.loginUrl; lg.target = '_blank'; lg.rel = 'noopener';
    add(u3, add(el('li'), t2), add(el('li'), m2), add(el('li'), w), add(el('li'), lg)); add(d, el('h3', '', 'تواصل'), u3);
    add(f, b, c, d);
    var tail = el('div', 'wrap'); tail.insertAdjacentHTML('beforeend', '<img class="flogo d-only" src="assets/logo-primary-white.svg" alt=""><img class="flogo l-only" src="assets/logo-primary.svg" alt="">'); tail.appendChild(el('p', 'rights', C.rights + ' © 2026 ' + C.name)); D.getElementById('end').appendChild(tail);
    var wa = D.getElementById('wa'); wa.href = waUrl(); wa.innerHTML = IC.wa;
    var top = D.getElementById('top'); top.innerHTML = IC.up; top.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' }); });
    D.getElementById('ld-word').textContent = C.tagline;
  })();

  /* ---------- مكوّنات الصفحات ---------- */
  function head(b, row) {
    if (!b.title && !b.eyebrow) return null;
    var h = el('div', 'sec-head reveal' + (row ? ' row' : '')), box = row ? el('div') : h;
    if (row) { box.style.display = 'grid'; box.style.gap = '10px'; h.appendChild(box); }
    if (b.eyebrow) { var e = el('span', 'eyebrow'); e.innerHTML = DOTS3; e.appendChild(el('span', '', b.eyebrow)); box.appendChild(e); }
    if (b.title) box.appendChild(title('h2', b.title, 'gt'));
    if (b.text) box.appendChild(el('p', '', b.text));
    if (row) h.appendChild(row);
    return h;
  }
  function sec(cls, b) { var s = el('section', cls); if (b && b.id) s.id = 's-' + b.id; var w = el('div', 'wrap'); s.appendChild(w); s._w = w; return s; }
  function dotFrame(img, alt, badge) {
    var f = el('div', 'dotframe reveal'), p = el('div', 'pic'), i = el('img'); i.src = img; i.alt = alt || ''; p.appendChild(i); f.appendChild(p); f.insertAdjacentHTML('beforeend', RING);
    var m = el('i', 'mini'); m.innerHTML = GDOT; f.appendChild(m);
    if (badge && badge[0]) { var bd = el('div', 'badge glass'); add(bd, el('b', '', badge[0]), badge[1] ? el('span', '', badge[1]) : null); f.appendChild(bd); }
    f.style.setProperty('--from', -1); return f;
  }
  function statDot(it, cls) {                      /* [رقم، بادئة، وحدة، وصف] */
    var s = el('div', 'stat reveal'), sh = el('div', 'shape'), box = el('div'), b = el('b', 'num', (it[1] || '') + it[0]);
    b._c = { v: it[0], pre: it[1] || '' }; sh.innerHTML = NDOT; add(box, b, it[2] ? el('small', '', it[2]) : null); sh.appendChild(box); add(s, sh, el('span', '', it[3])); return s;
  }
  function checkList(items, plain) { var u = el('ul', 'checks' + (plain ? ' plain' : '')); items.forEach(function (t, i) { var li = el('li', plain ? '' : 'glass reveal'); li.innerHTML = DOT; li.appendChild(el('span', '', t)); li.style.setProperty('--d', (i * 0.07) + 's'); li.style.setProperty('--from', 1); u.appendChild(li); }); return u; }
  function shot(img, alt, cap, wide) { var f = el('figure', 'shot reveal' + (wide ? ' wide' : '')), i = el('img'); i.src = img; i.alt = alt || ''; i.loading = 'lazy'; f.appendChild(i); if (cap) f.appendChild(el('figcaption', '', cap)); return f; }

  var B = {
    hero: function (b) {
      var solo = !b.img && !b.dot, s = sec('hero' + (b.big ? ' big' : '') + (solo ? ' solo' : '')), c = el('div', 'hero-copy');
      if (b.eyebrow) { var e = el('span', 'eyebrow'); e.innerHTML = DOTS3; e.appendChild(el('span', '', b.eyebrow)); c.appendChild(e); }
      var h = el('h1'); h.setAttribute('aria-label', b.title);
      kash(b.title).split(' ').forEach(function (w, i) { var sp = el('span', 'w gt', w); sp.style.setProperty('--i', i); sp.setAttribute('aria-hidden', 'true'); h.appendChild(sp); h.appendChild(D.createTextNode(' ')); });
      c.appendChild(h);
      if (b.text) c.appendChild(el('p', 'lead', b.text));
      if (b.btns) { var r = el('div', 'btn-row'); b.btns.forEach(function (x) { r.appendChild(btn(x[0], x[1], x[2])); }); c.appendChild(r); }
      if (b.file) { var f = el('a', 'file'); f.href = b.file[2]; f.target = '_blank'; f.rel = 'noopener'; add(f, el('b', '', b.file[0]), el('span', 'num', b.file[1]), arrow(true)); c.appendChild(f); }
      if (b.jumps) { var j = el('div', 'jumps'); b.jumps.forEach(function (x) { var a = el('a', 'chip', x[0]); link(a, '@' + x[1]); j.appendChild(a); }); c.appendChild(j); }
      if (b.note) { var n = el('p', 'note'); n.innerHTML = DOT; n.appendChild(el('span', '', b.note)); c.appendChild(n); }
      s._w.appendChild(c);
      if (b.img) {
        var hp = el('div', 'heropic reveal'), fr = el('figure', 'hp-img'), im = el('img'); im.src = b.img; im.alt = b.alt || ''; fr.appendChild(im); hp.appendChild(fr); hp.style.setProperty('--from', -1);
        if (b.badge && b.badge[0]) { var bd = el('div', 'hp-badge glass'), bt = el('div'); add(bt, el('b', '', b.badge[0]), b.badge[1] ? el('span', '', b.badge[1]) : null); add(bd, ico('truck'), bt); hp.appendChild(bd); }
        if (b.stat) { var st = el('div', 'hp-stat glass'), n9 = el('b', 'num', '' + b.stat[0]); n9._c = { v: b.stat[0], pre: '' }; add(st, n9, el('span', '', b.stat[1])); hp.appendChild(st); }
        var d1 = el('i', 'hp-dot a'), d2 = el('i', 'hp-dot b'); d1.innerHTML = GDOT; d2.innerHTML = NDOT; add(hp, d1, d2); s._w.appendChild(hp);
      }
      if (b.dot) { var d = el('div', 'bigdot-stat reveal'), box = el('div'), nb = el('b', 'num', b.dot[1] + b.dot[0]); nb._c = { v: b.dot[0], pre: b.dot[1] }; d.innerHTML = NDOT; add(box, nb, el('span', '', b.dot[2]), el('small', '', b.dot[3])); d.appendChild(box); s._w.appendChild(d); }
      return s;
    },
    stats: function (b) { var s = sec('', b), g = el('div', 'stats' + (b.items.length === 3 ? ' three' : '')); add(s._w, head(b)); b.items.forEach(function (it, i) { var x = statDot(it); x.style.setProperty('--d', (i * 0.1) + 's'); g.appendChild(x); }); s._w.appendChild(g); return s; },
    band: function (b) {
      var s = sec('band alt', b), e = el('span', 'eyebrow reveal'); e.innerHTML = DOTS3; e.appendChild(el('span', '', b.eyebrow));
      var u = el('ul'); b.items.forEach(function (it, i) { var li = el('li', 'glass reveal'), n = el('b', 'num', '' + it[0]); n._c = { v: it[0], pre: '' }; add(li, n, el('span', '', it[1])); li.style.setProperty('--d', (i * 0.1) + 's'); u.appendChild(li); });
      add(s._w, e, title('h2', b.title, 'gt reveal'), u); return s;
    },
    cards: function (b) {
      var s = sec('', b), g = el('div', 'cards'); g.style.setProperty('--cols', b.cols || 3);
      add(s._w, head(b, b.link ? tlink(b.link[0], b.link[1]) : null));
      b.items.forEach(function (it, i) {
        var c = el('article', 'card glass reveal' + (b.big ? ' big' : '')), h = el('h3', '', it[0]); c.appendChild(ico(icoFor(it[0])));
        if (b.numbered) c.appendChild(el('span', 'no num', ('0' + (i + 1)).slice(-2)));
        add(c, h, el('p', '', it[1])); if (it[2]) c.appendChild(tlink(it[3] || b.more || '', it[2]));
        c.style.setProperty('--d', ((i % (b.cols || 3)) * 0.08) + 's'); c.style.setProperty('--from', i % 2 ? 1 : -1); g.appendChild(c);
      });
      s._w.appendChild(g); return s;
    },
    split: function (b) {
      var s = sec('split', b), h = head(b); h.appendChild(tlink(b.link[0], b.link[1]));
      var g = el('div', 'cards'); b.cards.forEach(function (it, i) { var c = el('article', 'card glass reveal'), t = el('h3', '', it[0]); add(c, ico(icoFor(it[0])), t, el('p', '', it[1])); c.style.setProperty('--d', (i * 0.08) + 's'); c.style.setProperty('--from', 1); g.appendChild(c); });
      add(s._w, h, g); return s;
    },
    steps: function (b) {
      var s = sec('alt', b), g = el('ol', 'steps' + (b.wide ? ' wide' : '')); g.style.setProperty('--n', b.items.length); add(s._w, head(b));
      b.items.forEach(function (it, i) { var li = el('li', 'step reveal' + (b.wide ? ' glass' : '')), p = el('div', 'pin'); p.innerHTML = GDOT; p.appendChild(el('b', 'num', ('0' + (i + 1)).slice(-2))); add(li, p, el('h3', '', it[0]), el('p', '', it[1])); li.style.setProperty('--d', (i * 0.09) + 's'); g.appendChild(li); });
      s._w.appendChild(g); return s;
    },
    checks: function (b) {
      var s = sec('', b); add(s._w, head(b));
      if (b.img) { var w = el('div', 'withpic'); add(w, checkList(b.items), shot(b.img, b.alt, b.cap)); s._w.appendChild(w); } else { var u = checkList(b.items); u.style.maxWidth = '900px'; s._w.appendChild(u); }
      return s;
    },
    feature: function (b) {
      var s = sec('', b), g = el('div', 'feat'); add(s._w, head(b, tlink(b.link[0], b.link[1])));
      b.items.forEach(function (it, i) { var c = el('article', 'fcard reveal'), im = el('img'), box = el('div', 'in'); im.src = it.img; im.alt = it.alt; im.loading = 'lazy';
        add(box, el('span', 'tag', it.tag), el('small', '', it.place), el('h3', '', it.title), el('p', '', it.text), el('span', 'st', it.stat)); add(c, im, box); c.style.setProperty('--d', (i * 0.12) + 's'); g.appendChild(c); });
      s._w.appendChild(g); return s;
    },
    service: function (b, i, n) {
      var s = sec('service' + (n % 2 ? ' flip' : ''), b), c = el('div', 's-copy reveal'); s.appendChild(el('span', 's-no num', ('0' + (n + 1)).slice(-2)));
      add(c, title('h2', b.title, 'gt'), el('p', '', b.text), checkList(b.checks, true));
      if (b.stat) c.appendChild(el('span', 's-stat', b.stat));
      if (b.who) { var w = el('div', 'who glass'); add(w, el('h3', '', b.who[0]), el('p', '', b.who[1])); c.appendChild(w); }
      c.appendChild(btn(b.btn, 'request', 'gold')); c.style.setProperty('--from', n % 2 ? -1 : 1);
      add(s._w, c, shot(b.img, b.alt, null, b.wideImg)); return s;
    },
    grid: function (b) {
      var s = sec('', b), cats = [], f = el('div', 'filters reveal'), g = el('div', 'pgrid'), cards = [];
      add(s._w, head(b, el('span', 'count', b.count)));
      b.items.forEach(function (it) { if (cats.indexOf(it[1]) < 0) cats.push(it[1]); });
      function pick(cat, chip) { [].forEach.call(f.children, function (x) { x.setAttribute('aria-pressed', x === chip ? 'true' : 'false'); }); cards.forEach(function (c) { c.hidden = !!cat && c._cat !== cat; }); }
      [null].concat(cats).forEach(function (cat) { var ch = el('button', 'chip', cat || b.all); ch.type = 'button'; ch.setAttribute('aria-pressed', cat ? 'false' : 'true'); ch.addEventListener('click', function () { pick(cat, ch); }); f.appendChild(ch); });
      b.items.forEach(function (it, i) {
        var c = el('button', 'pcard glass reveal'), ph = el('div', 'ph'), im = el('img'), tx = el('div', 'tx'), d = el('i'); c.type = 'button'; c._cat = it[1];
        im.src = 'img/' + it[0] + '.jpg'; im.alt = it[4]; im.loading = 'lazy'; d.innerHTML = GDOT; add(ph, im, el('span', '', it[1]), d); add(tx, el('h3', '', it[2]), el('p', '', it[3])); add(c, ph, tx);
        c.setAttribute('aria-label', it[2] + '، ' + it[1] + '. اضغط لتكبير الصورة'); c.style.setProperty('--d', ((i % 3) * 0.08) + 's');
        c.addEventListener('click', function () { openLb(im.src, it[4], it[2], it[1] + ' · ' + it[3]); }); cards.push(c); g.appendChild(c);
      });
      add(s._w, f, g); return s;
    },
    quote: function (b) {
      var s = sec('quote alt', b), q = el('blockquote', 'qbox glass reveal'); q.style.margin = 0; add(s._w, head(b)); q.appendChild(el('span', 'mark', '“'));
      b.paras.forEach(function (p) { q.appendChild(el('p', '', p)); });
      var by = el('footer', 'by'), box = el('div'); by.innerHTML = DOT; add(box, el('b', '', b.by), el('span', '', b.role)); by.appendChild(box); q.appendChild(by);
      if (b.img) { var w2 = el('div', 'qwrap'), ar = el('figure', 'fpic reveal'), ai = el('img'); ai.src = b.img; ai.alt = b.alt || ''; ar.appendChild(ai); ar.style.setProperty('--from', 1); add(w2, ar, q); s._w.appendChild(w2); } else s._w.appendChild(q);
      return s;
    },
    team: function (b) { var s = sec('team alt', b), g = el('div', 'stats three'); add(s._w, head(b)); b.items.forEach(function (it, i) { var x = statDot(it); x.style.setProperty('--d', (i * 0.1) + 's'); g.appendChild(x); }); s._w.appendChild(g); return s; },
    logos: function (b) {
      var s = sec('plogos', b); add(s._w, head(b));
      function tile(o) { var t = el('div', 'ltile'), im = el('img'); im.src = o[0]; im.alt = o[1] || ''; if (o[1]) t.title = o[1]; im.loading = 'lazy'; t.appendChild(im); return t; }
      function label(x) { var h = el('h3', 'plabel'); h.innerHTML = DOT; h.appendChild(el('span', '', x)); return h; }
      var g = el('div', 'govrow'); b.gov.forEach(function (o, i) { var t = tile(o); t.classList.add('reveal'); t.style.setProperty('--d', (i * 0.07) + 's'); g.appendChild(t); });
      add(s._w, label(b.govLabel), g, label(b.otherLabel));
      var n = b.logos.length, half = Math.ceil(n / 2);
      [0, 1].forEach(function (r) { var m = el('div', 'lmarq' + (r ? ' rev' : '')), inner = el('div'), from = r ? half : 0, to = r ? n : half; for (var k = 0; k < 2; k++) for (var i = from; i < to; i++) inner.appendChild(tile(b.logos[i])); m.appendChild(inner); s.appendChild(m); });
      return s;
    },
    note: function (b) {
      var s = sec('note', b), n = el('div', 'nbox glass reveal'); add(n, title('h2', b.title, 'gt'), el('p', '', b.text));
      if (b.sub) { var x = el('div', 'sub'); add(x, el('b', '', b.sub[0]), el('span', '', b.sub[1])); n.appendChild(x); }
      if (b.link) n.appendChild(tlink(b.link[0], b.link[1])); if (b.ext) n.appendChild(tlink(b.ext[0], b.ext[1], true));
      s._w.appendChild(n); return s;
    },
    faq: function (b) {
      var s = sec('alt', b), g = el('div', 'faq'); add(s._w, head(b));
      b.items.forEach(function (it, i) { var d = el('details', 'glass reveal'), sm = el('summary'); add(sm, el('span', '', it[0]), el('i', '', '+')); add(d, sm, el('p', '', it[1])); d.style.setProperty('--d', (i * 0.06) + 's'); g.appendChild(d); });
      s._w.appendChild(g); return s;
    },
    cta: function (b) {
      var s = sec('cta', b), w = s._w, e = el('span', 'eyebrow'), r = el('div', 'btn-row'); w.classList.add('reveal'); e.innerHTML = DOTS3; e.appendChild(el('span', '', b.eyebrow));
      var d1 = el('i', 'deco'), d2 = el('i', 'deco b'); d1.innerHTML = GDOT; d2.innerHTML = GDOT;
      add(r, btn(C.quote, 'request', 'gold'), btn('واتساب \u2066' + C.phone + '\u2069', waUrl(), '', true)); add(w, d1, d2, e, title('h2', b.title), el('p', '', b.text), r); return s;
    },
    contact: function (b) {
      var s = sec('contact', b), info = el('div', 'cinfo');
      function ic(t, v, extra, cls) { var c = el('article', 'card glass reveal'); add(c, ico(icoFor(t)), el('h2', '', t), el('span', 'v ' + (cls || ''), v), extra); c.style.setProperty('--from', 1); info.appendChild(c); }
      ic('الجوال والواتساب', C.phone, tlink(b.proposal ? 'تواصل عبر الواتساب' : 'تحدث معنا عبر الواتساب', waUrl(), true), 'num');
      var ml = el('a', 'tlink', C.email); ml.href = 'mailto:' + C.email; ic('البريد الإلكتروني', C.email, null);
      ic('المقر', C.address, b.link ? tlink(b.link[0], b.link[1]) : null); info.lastChild.querySelector('.v').style.fontSize = '1.05rem';
      if (b.org) { var o = el('article', 'card glass reveal'); add(o, ico('bank'), el('h2', '', b.org[0]), el('p', '', b.org[1]), tlink(b.org[2], 'request')); info.appendChild(o); }
      add(s._w, info, form(b.form, b.proposal)); return s;
    }
  };

  /* ---------- النماذج: تجهّز الرسالة ثم تفتح الواتساب ---------- */
  var FV = {};                                     /* قيم الحقول، تُحفظ عند تحديث الصفحة */
  function form(f, proposal) {
    var box = el('form', 'form glass reveal'), g = el('div', 'fgrid'), msg = el('p', 'msg'), go2 = el('a', 'btn btn--gold'), get = [];
    box.noValidate = true; msg.setAttribute('role', 'alert'); add(box, el('h2', '', f.title), f.text ? el('p', '', f.text) : null);
    f.fields.forEach(function (x) {
      var id = x[0], lab = x[1], kind = x[2], req = x[3], w, inp;
      function label(e) { var sp = el('span', '', lab + ' '); if (req) sp.appendChild(el('em', '', '*')); return sp; }
      if (kind === 'checks') {
        w = el('fieldset', 'fld full'); var lg = el('legend', '', lab + ' '); if (req) lg.appendChild(el('em', '', '*')); var o = el('div', 'opts'), boxes = [];
        x[4].forEach(function (opt, i) { var l = el('label'), c = el('input'); c.type = 'checkbox'; c.id = id + '-' + i; c.checked = !!FV[c.id]; c.addEventListener('change', function () { FV[c.id] = c.checked; upd(); }); add(l, c, el('span', '', opt)); o.appendChild(l); boxes.push([c, opt]); });
        add(w, lg, el('span', 'hint', x[5]), o); get.push([lab, req, function () { return boxes.filter(function (b) { return b[0].checked; }).map(function (b) { return b[1]; }).join('، '); }]);
      } else {
        w = el('label', 'fld' + (kind === 'area' ? ' full' : '')); w.appendChild(label());
        if (kind === 'area') inp = el('textarea'); else if (kind === 'select') { inp = el('select'); x[4].forEach(function (opt, i) { var op = el('option', '', opt); op.value = i ? opt : ''; inp.appendChild(op); }); } else { inp = el('input'); inp.type = kind; if (kind === 'tel') { inp.inputMode = 'tel'; inp.dir = 'ltr'; } }
        inp.id = id; inp.maxLength = kind === 'area' ? 800 : 120; if (req) inp.required = true; if (FV[id]) inp.value = FV[id];
        inp.addEventListener('input', function () { FV[id] = inp.value; upd(); }); inp.addEventListener('change', function () { FV[id] = inp.value; upd(); });
        w.appendChild(inp); get.push([lab.replace(' (اختياري)', ''), req, function () { return inp.value.trim(); }, inp]);
      }
      g.appendChild(w);
    });
    function text() { var L = [proposal ? 'طلب عرض سعر' : 'استفسار من الموقع']; get.forEach(function (x) { var v = x[2](); if (v) L.push(x[0] + ': ' + v); }); return L.join('\n'); }
    function upd() { go2.href = waUrl(text()); msg.textContent = ''; }
    add(go2, el('span', '', 'متابعة عبر الواتساب'), arrow(true)); go2.target = '_blank'; go2.rel = 'noopener';
    go2.addEventListener('click', function (e) { var miss = get.filter(function (x) { return x[1] && !x[2](); }); if (miss.length) { e.preventDefault(); msg.textContent = 'أكمل الحقول المطلوبة: ' + miss.map(function (x) { return x[0]; }).join('، ') + '.'; if (miss[0][3]) miss[0][3].focus(); } });
    box.addEventListener('submit', function (e) { e.preventDefault(); go2.click(); });
    var row = el('div', 'btn-row'); row.appendChild(go2); add(box, g, el('p', 'hint', f.note), msg, row); upd(); return box;
  }

  /* ---------- تكبير الصورة ---------- */
  var lb = D.getElementById('lb'), lbImg = lb.querySelector('img'), lbT = lb.querySelector('b'), lbS = lb.querySelector('span'), lbX = lb.querySelector('button'), lastFocus = null;
  lbX.innerHTML = IC.x;
  function openLb(src, alt, t, s) { lastFocus = D.activeElement; lbImg.src = src; lbImg.alt = alt; lbT.textContent = t; lbS.textContent = s; lb.classList.add('on'); lb.setAttribute('aria-hidden', 'false'); lbX.focus(); }
  function closeLb() { lb.classList.remove('on'); lb.setAttribute('aria-hidden', 'true'); if (lastFocus) lastFocus.focus(); }
  lbX.addEventListener('click', closeLb); lb.addEventListener('click', function (e) { if (e.target === lb) closeLb(); });
  D.addEventListener('keydown', function (e) { if (e.key === 'Escape' && lb.classList.contains('on')) closeLb(); });

  /* ---------- الرسم ---------- */
  var io = null;
  function count(e) { var c = e._c; if (!c || e._done) return; e._done = 1; if (calm) return; var t0 = null, dur = 1700; (function step(ts) { if (t0 == null) t0 = ts; var k = Math.min(1, (ts - t0) / dur), v = Math.round(c.v * (1 - Math.pow(1 - k, 3))); e.textContent = c.pre + v; if (k < 1) requestAnimationFrame(step); })(performance.now()); }
  function wipe(out) { var w = el('div', 'wipe' + (out ? ' out' : '')); w.setAttribute('aria-hidden', 'true'); w.innerHTML = '<svg viewBox="0 0 1600 190" preserveAspectRatio="none"><path class="fillp" d="M0 190V120C260 20 520 10 800 80 1080 150 1340 130 1600 40V190Z"/><path class="linep" vector-effect="non-scaling-stroke" d="M0 120C260 20 520 10 800 80 1080 150 1340 130 1600 40"/></svg>'; return w; }
  var rows = [];
  function marquee() {
    var m = el('div', 'marquee'); m.setAttribute('aria-hidden', 'true');
    [C.marquee.slice(0, 5), C.marquee.slice(5)].forEach(function (words, i) { var row = el('div', 'mrow r' + (i + 1)); for (var k = 0; k < 6; k++) words.forEach(function (t) { var sp = el('span'); sp.appendChild(el('b', '', t)); sp.insertAdjacentHTML('beforeend', DOT); row.appendChild(sp); }); row._n = words.length; row._dir = i % 2 ? -1 : 1; m.appendChild(row); rows.push(row); });
    return m;
  }
  function render(r) {
    cur = r; var P = C.pages[r], nS = 0, lastOut = null; D.title = P.title; main.textContent = ''; rows = [];
    [].forEach.call(nav.querySelectorAll('a[data-r]'), function (a) { if (a.dataset.r === r) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    P.blocks.forEach(function (b, i) {
      var s = B[b.type](b, i, b.type === 'service' ? nS++ : 0), alt = s.classList.contains('alt');
      if (alt) { if (lastOut && main.lastChild === lastOut) main.removeChild(lastOut); else main.appendChild(wipe()); } main.appendChild(s); lastOut = null; if (alt) main.appendChild(lastOut = wipe(true));
      if (b.type === 'hero' && b.big) main.appendChild(marquee());
    });
    wipes = [].slice.call(mainEl.querySelectorAll('.wipe svg')); drifts = [].slice.call(mainEl.querySelectorAll('[data-drift]')); measureSoon(); setTimeout(measure, 700);
    if (io) io.disconnect();
    var els = mainEl.querySelectorAll('.reveal:not(.in)');
    if (!('IntersectionObserver' in window) || calm) { [].forEach.call(mainEl.querySelectorAll('.num'), count); return; }
    io = new IntersectionObserver(function (en) { en.forEach(function (x) { if (!x.isIntersecting) return; var e = x.target; e.classList.remove('pre'); e.classList.add('in'); io.unobserve(e); [].forEach.call(e.querySelectorAll('.num'), count); if (e._c) count(e); }); }, { threshold: 0.14, rootMargin: '0px 0px -6% 0px' });
    [].forEach.call(els, function (e) { e.classList.add('pre'); io.observe(e); });
  }

  /* ============ محرّك موقع فريق الإعلام كما هو: الخطان الجانبيان، شبكة النقاط، التموّج، كومة النقاط، المؤشر، والحلقة المربوطة بالتمرير ============ */
  var prog = D.getElementById('prog'), topB = D.getElementById('top'), topBar = D.querySelector('.top'), endEl = D.getElementById('end');
  var vw = innerWidth, vh = innerHeight, tsvg = D.getElementById('thread'), lines = [], mainTop = 0, maxScroll = 1, NS = 'http://www.w3.org/2000/svg', wipes = [], drifts = [];
  function sv2(tag, cls) { var e = D.createElementNS(NS, tag); if (cls) e.setAttribute('class', cls); return e; }
  var mt = null; function measureSoon() { clearTimeout(mt); mt = setTimeout(measure, 120); }
  function measure() {
    vw = innerWidth; vh = innerHeight; mainTop = mainEl.getBoundingClientRect().top + scrollY;
    rows.forEach(function (r) { var c = r.children; r._w = c.length > r._n ? Math.abs(c[r._n].offsetLeft - c[0].offsetLeft) : r.scrollWidth; });
    maxScroll = Math.max(1, root.scrollHeight - vh);
    tsvg.setAttribute('height', 0);                 /* حتى لا يحسب ارتفاع الخطين القديم ضمن ارتفاع الصفحة الجديدة */
    var W = mainEl.clientWidth, Hh = mainEl.scrollHeight;
    tsvg.setAttribute('width', W); tsvg.setAttribute('height', Hh); tsvg.setAttribute('viewBox', '0 0 ' + W + ' ' + Hh);
    tsvg.innerHTML = ''; lines = [];
    var gut = vw <= 760 ? 20 : Math.max(vw * 0.07, 64), m = gut * 0.5;
    /* خط يمين لحاله وخط يسار لحاله: موجة منتظمة واحدة من أعلى الصفحة حتى تخرج من أسفلها، والخطان متناظران */
    var A = vw <= 760 ? 3 : Math.min(24, m - 8), PER = vw <= 760 ? 520 : 720, stepY = 24;
    [W - m, m].forEach(function (bx, si) {
      var sg = si ? -1 : 1, d = '', y;
      for (y = 86; y <= Hh + 300; y += stepY) d += (d ? ' L' : 'M') + (bx + sg * A * Math.sin((y - 86) / PER * 6.2832)).toFixed(1) + ' ' + y;
      var base = sv2('path', 'base'), glow = sv2('path', 'glow'), lit = sv2('path', 'lit');
      [base, glow, lit].forEach(function (p) { p.setAttribute('d', d); p.setAttribute('stroke-linejoin', 'round'); tsvg.appendChild(p); });
      var TL = base.getTotalLength(), N = Math.min(900, Math.ceil(Hh / 12)), ys = new Array(N + 1);
      for (var k = 0; k <= N; k++) ys[k] = base.getPointAtLength(TL * k / N).y;
      glow.style.strokeDasharray = lit.style.strokeDasharray = TL;
      var L = { base: base, glow: glow, lit: lit, TL: TL, ys: ys };
      var tip = sv2('g', 'tip'), tu = sv2('use'); tu.setAttribute('href', '#dotp'); tu.setAttribute('transform', 'scale(' + (vw <= 760 ? 0.1 : 0.22) + ') translate(-338.6 -431.8)');
      tip.appendChild(tu); tsvg.appendChild(tip); L.tip = tip; lines.push(L);
    });
    initPile(); if (calm) { drawField(0, 0, -1, -1); drawPile(0); }
  }
  function lenAt(L, y) {
    var ys = L.ys, lo = 0, hi = ys.length - 1; if (y <= ys[0]) return 0; if (y >= ys[hi]) return L.TL;
    while (hi - lo > 1) { var mid = (lo + hi) >> 1; if (ys[mid] < y) lo = mid; else hi = mid; }
    return L.TL * (lo + (y - ys[lo]) / ((ys[hi] - ys[lo]) || 1)) / (ys.length - 1);
  }

  /* شبكة النقاط: صفوف منتظمة تمرّ عليها موجة ضوء */
  var cv = D.getElementById('field'), cx2 = cv.getContext('2d'), dpr = Math.min(devicePixelRatio || 1, 1.5), sprites = [];
  var BIG = D.getElementById('bigdot').getAttribute('d');
  function initField() {
    cv.width = Math.round(vw * dpr); cv.height = Math.round(vh * dpr);
    if (sprites.length) return;
    var p2 = new Path2D(BIG), w = 15, light = isLight();
    [0, 1].forEach(function (filled) {
      var c = D.createElement('canvas'), k = w * dpr / 606; c.width = Math.ceil(w * dpr) + 4; c.height = Math.ceil(w * dpr * 777 / 606) + 4;
      var x = c.getContext('2d'); x.translate(2, 2); x.scale(k, k); x.translate(-223, -151);
      if (filled) { var gr = x.createLinearGradient(595, 172, 452, 908); gr.addColorStop(0, light ? '#BCA06B' : '#F2ECE1'); gr.addColorStop(1, light ? '#7E6736' : '#BCA06B'); x.fillStyle = gr; x.fill(p2); }
      else { x.strokeStyle = light ? '#7E6736' : '#BCA06B'; x.lineWidth = 46; x.stroke(p2); }
      sprites.push(c);
    });
  }
  var ripples = [], RIP = 1500;
  function drawField(t, sy, mxp, myp) {
    while (ripples.length && t - ripples[0].t > RIP) ripples.shift();
    if (!sprites.length) return;
    cx2.clearRect(0, 0, cv.width, cv.height);
    var gx = vw <= 760 ? 64 : 88, gy = vw <= 760 ? 78 : 104, R = 140;
    var off = ((-(sy * 0.22)) % (gy * 2) + gy * 2) % (gy * 2), tt = t * 0.0011;
    var rowsN = Math.ceil(vh / gy) + 4, colsN = Math.ceil(vw / gx) + 2, light = isLight();
    for (var r = 0; r < rowsN; r++) {
      var y0 = r * gy + off - gy * 2, ox = (r % 2) ? gx / 2 : 0;
      for (var c = 0; c < colsN; c++) {
        var x = c * gx + ox - gx / 2, y = y0;
        var w = (Math.sin(x * 0.0062 + y * 0.0048 - tt) + 1) / 2; w = w * w * w;
        y += Math.sin(x * 0.01 - tt * 1.3) * 5;
        for (var q = 0; q < ripples.length; q++) {
          var rp = ripples[q], age = t - rp.t, rx = x - rp.x, ry = y - rp.y, rd = Math.sqrt(rx * rx + ry * ry) || 1, dl = rd - age * 0.6;
          if (dl > -90 && dl < 90) { var k2 = (1 - Math.abs(dl) / 90) * (1 - age / RIP); x += rx / rd * k2 * 30; y += ry / rd * k2 * 30; w = Math.min(1, w + k2); }
        }
        if (fine && mxp > -1) { var dx = x - mxp, dy = y - myp, d2 = dx * dx + dy * dy; if (d2 < R * R) { var dd = Math.sqrt(d2) || 1, f = (1 - dd / R); f = f * f * 46; x += dx / dd * f; y += dy / dd * f; w = Math.min(1, w + (1 - dd / R) * 0.8); } }
        var s = sprites[w > 0.55 ? 1 : 0], sc = 0.62 + w * 0.55;
        cx2.globalAlpha = (light ? 0.16 : 0.10) + w * 0.42;
        cx2.drawImage(s, x * dpr - s.width * sc / 2, y * dpr - s.height * sc / 2, s.width * sc, s.height * sc);
      }
    }
  }
  /* التموّج عند الضغط: حلقات تتسع من مكان الضغطة وتدفع النقاط */
  if (!calm) addEventListener('pointerdown', function (e) {
    if (lb.classList.contains('on')) return;
    ripples.push({ x: e.clientX, y: e.clientY, t: performance.now() }); if (ripples.length > 6) ripples.shift();
    var r = el('span', 'rip'); r.innerHTML = '<i></i><i></i><i></i>'; r.style.left = e.clientX + 'px'; r.style.top = e.clientY + 'px'; body.appendChild(r);
    setTimeout(function () { r.remove(); }, 1500);
  }, { passive: true });

  /* آخر الموقع: كومة نقاط ثابتة، يشقّها الماوس فتعلو النقاط حوله ثم ترجع ببطء */
  var pile = el('canvas', 'pile'), px2 = pile.getContext('2d'), pileOn = false, pW = 0, pH2 = 0, pSpr = [];
  pile.setAttribute('aria-hidden', 'true'); endEl.appendChild(pile);
  function hash(i, j) { var n = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return n - Math.floor(n); }
  function initPile() {
    var r = pile.getBoundingClientRect(); pW = r.width; pH2 = r.height; pile.width = Math.round(pW * dpr); pile.height = Math.round(pH2 * dpr);
    var p2 = new Path2D(BIG), w = 13, light = isLight(); pSpr = [];
    [0, 1].forEach(function () {
      var c = D.createElement('canvas'), k = w * dpr / 606; c.width = Math.ceil(w * dpr) + 4; c.height = Math.ceil(w * dpr * 777 / 606) + 4;
      var x = c.getContext('2d'); x.translate(2, 2); x.scale(k, k); x.translate(-223, -151);
      x.fillStyle = light ? '#000' : '#BCA06B'; x.fill(p2); pSpr.push(c);
    });
    dots = [];
  }
  function surf(x, t) { return pH2 * 0.40 + Math.sin(x * 0.0058 + t * 0.0006) * pH2 * 0.15 + Math.sin(x * 0.0171 - t * 0.0011) * pH2 * 0.07; }
  var dots = [], pmx = -999, pmy = -999;
  function buildDots() {
    dots = []; var gx = 25, gy = 21, cols = Math.ceil(pW / gx) + 1, rowsN = Math.ceil(pH2 / gy) + 1, i, j;
    for (i = 0; i < cols; i++) for (j = 0; j < rowsN; j++) {
      var h1 = hash(i, j), x = i * gx + (j % 2 ? gx / 2 : 0) + (h1 - 0.5) * 9, y = j * gy + (hash(j, i) - 0.5) * 8;
      if (y >= surf(i * gx, 0)) dots.push({ hx: x, hy: y, a0: (h1 - 0.5) * 1.5, ox: 0, oy: 0, r: 0, k: 0.85 + hash(i + 9, j + 3) * 0.3 });
    }
  }
  function drawPile(t) {
    if (!pSpr.length || !pW) return;
    if (!dots.length) buildDots();
    var rc = pile.getBoundingClientRect(), on = fine && mx >= 0, mxp = on ? mx - rc.left : -999, myp = on ? my - rc.top : -999, R = vw <= 760 ? 80 : 125, i, q;
    pmx = mxp; pmy = myp;
    px2.setTransform(1, 0, 0, 1, 0, 0); px2.clearRect(0, 0, pile.width, pile.height);
    var sp = pSpr[0], sw = sp.width / dpr, sh = sp.height / dpr;
    for (i = 0; i < dots.length; i++) {
      var d = dots[i];
      if (!calm) {
        var dx = d.hx - mxp, dy = d.hy - myp, d0 = Math.sqrt(dx * dx + dy * dy) || 1, tx = 0, ty = 0;
        if (d0 < R * 1.7) { var push = 0.8 * R - 0.47 * d0, ux = dx / d0, uy = dy / d0 - 0.6 * Math.max(0, 1 - d0 / R), ul = Math.sqrt(ux * ux + uy * uy) || 1; tx = ux / ul * push * d.k; ty = uy / ul * push * d.k; }
        for (q = 0; q < ripples.length; q++) {
          var rp = ripples[q], age = t - rp.t, rx = d.hx - (rp.x - rc.left), ry = d.hy - (rp.y - rc.top), rd = Math.sqrt(rx * rx + ry * ry) || 1, dl = rd - age * 0.6;
          if (dl > -60 && dl < 60) { var k2 = (1 - Math.abs(dl) / 60) * (1 - age / RIP); tx += rx / rd * k2 * 26; ty += ry / rd * k2 * 26 - k2 * 10; }
        }
        var rate = (d0 < R * 1.7 || ripples.length) ? 0.2 : 0.018;
        d.ox += (tx - d.ox) * rate; d.oy += (ty - d.oy) * rate; d.r = d.ox * 0.012;
      }
      var ang = d.a0 + d.r, c = Math.cos(ang) * dpr, sn = Math.sin(ang) * dpr;
      px2.globalAlpha = 0.92; px2.setTransform(c, sn, -sn, c, (d.hx + d.ox) * dpr, (d.hy + d.oy) * dpr); px2.drawImage(sp, -sw / 2, -sh / 2, sw, sh);
    }
  }
  if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { pileOn = es[0].isIntersecting; }, { rootMargin: '80px' }).observe(pile); else pileOn = true;
  function themeChanged() { sprites = []; initField(); initPile(); if (calm) { drawField(0, 0, -1, -1); drawPile(0); } }

  /* الماوس: نقطة، حلقة، هالة، وإضاءة البطاقات */
  var mx = -1, my = -1, cxp = 0, cyp = 0, hx = 0, hy = 0;
  var curEl = D.querySelector('.cursor'), halo = D.querySelector('.halo'), ring = el('div', 'cring'), rgx = 0, rgy = 0; ring.setAttribute('aria-hidden', 'true'); body.appendChild(ring);
  var HOT = 'a,button,summary,label,.card,.fcard,.pcard,.stat,.step';
  if (fine && !calm) {
    addEventListener('pointermove', function (e) {
      if (mx < 0) { cxp = hx = rgx = e.clientX; cyp = hy = rgy = e.clientY; }
      mx = e.clientX; my = e.clientY;
      var hot = !!(e.target.closest && e.target.closest(HOT)); curEl.classList.add('on'); ring.classList.add('on'); ring.classList.toggle('hot', hot); curEl.classList.toggle('hot', hot); halo.classList.add('on');
      var c = e.target.closest && e.target.closest('.card'); if (c) { var b = c.getBoundingClientRect(); c.style.setProperty('--mx', (e.clientX - b.left) + 'px'); c.style.setProperty('--my', (e.clientY - b.top) + 'px'); }
    }, { passive: true });
    root.addEventListener('mouseleave', function () { ring.classList.remove('on'); curEl.classList.remove('on'); halo.classList.remove('on'); mx = -1; });
  }

  /* الحلقة الرئيسية: الحركة مربوطة بموضع التمرير */
  var sy = scrollY, lastT = 0, fieldO = 1;
  function frame(t) {
    var raw = scrollY, dt = Math.min(100, t - lastT || 16), i; lastT = t;
    sy += (raw - sy) * (calm ? 1 : 1 - Math.exp(-dt / 120));
    topBar.classList.toggle('solid', raw > 40); topB.classList.toggle('on', raw > 700);
    var pr = clamp(raw / maxScroll); prog.style.transform = 'scaleX(' + pr + ')';
    for (i = 0; i < lines.length; i++) {            /* الخطان الجانبيان يمتلئان بالضوء مع التمرير */
      var L = lines[i], ty = (calm ? raw : sy) + vh * (0.5 + 0.7 * pr) - mainTop, len = lenAt(L, ty);
      L.lit.style.strokeDashoffset = L.glow.style.strokeDashoffset = L.TL - len;
      var pt = L.base.getPointAtLength(len); L.tip.setAttribute('transform', 'translate(' + pt.x.toFixed(1) + ' ' + pt.y.toFixed(1) + ')');
    }
    if (!calm) {
      for (i = 0; i < rows.length; i++) { var r = rows[i]; if (!r._w) continue; var off = ((sy * 0.5 * r._dir * -1) % r._w + r._w) % r._w; r.style.transform = 'translate3d(' + (-off) + 'px,0,0)'; }
      for (i = 0; i < wipes.length; i++) { var wr = wipes[i].parentNode.getBoundingClientRect(); if (wr.bottom > -50 && wr.top < vh + 50) wipes[i].style.transform = 'translate3d(' + (clamp(wr.top / vh - 0.5, -0.5, 0.5) * -16) + '%,0,0)'; }
      for (i = 0; i < drifts.length; i++) { var e = drifts[i], dr = e.getBoundingClientRect(); if (dr.bottom > -80 && dr.top < vh + 80) e.style.transform = 'translate3d(' + (((dr.top + dr.height / 2) / vh - 0.5) * (vw > 760 ? 90 : 26) * -1 * +e.getAttribute('data-drift')) + 'px,0,0)'; }
      if (mx >= 0) {
        cxp += (mx - cxp) * 0.35; cyp += (my - cyp) * 0.35; hx += (mx - hx) * 0.07; hy += (my - hy) * 0.07;
        curEl.style.transform = 'translate3d(' + cxp + 'px,' + cyp + 'px,0)'; rgx += (mx - rgx) * 0.14; rgy += (my - rgy) * 0.14; ring.style.transform = 'translate3d(' + rgx + 'px,' + rgy + 'px,0)';
        halo.style.transform = 'translate3d(' + hx + 'px,' + hy + 'px,0)';
      }
      /* شبكة الخلفية تتوقف عند ختام الموقع: من هناك لا يبقى إلا كومة النقاط */
      var ct = endEl.getBoundingClientRect().top, fo = clamp((ct - vh * 0.45) / (vh * 0.45));
      if (fo !== fieldO) { fieldO = fo; cv.style.opacity = fo; }
      if (fo > 0) drawField(t, sy, fine ? hx : -1, hy);
      if (pileOn) drawPile(t);
    }
    requestAnimationFrame(frame);
  }
  var rz; addEventListener('resize', function () { clearTimeout(rz); rz = setTimeout(function () { measure(); cv.width = Math.round(vw * dpr); cv.height = Math.round(vh * dpr); }, 160); });
  if (D.fonts && D.fonts.ready) D.fonts.ready.then(function () { setTimeout(measure, 60); });
  addEventListener('load', function () { setTimeout(measure, 250); });
  /* الدخولية: الشعار أولًا */
  var loader = D.getElementById('loader');
  function endLoader() { if (!root.classList.contains('loading') || loader.classList.contains('bye')) return; loader.classList.add('bye'); body.classList.add('ready'); setTimeout(function () { root.classList.remove('loading'); measure(); }, 1000); }
  if (root.classList.contains('loading')) { setTimeout(endLoader, 3400); loader.addEventListener('click', endLoader); } else body.classList.add('ready');
  function engine() { measure(); initField(); if (calm) { drawField(0, 0, -1, -1); drawPile(0); } requestAnimationFrame(frame); }

  /* ---------- البدء، مع حفظ الصفحة وما كُتب في النماذج عند تحديث الموقع ---------- */
  function start(d) { d = d || {}; if (d.f && typeof d.f === 'object') FV = d.f; var r = (location.hash.slice(1)) || d.r || 'home'; go(ROUTES.indexOf(r) >= 0 ? r : 'home', null, true); engine(); if (d.y) setTimeout(function () { window.scrollTo(0, d.y); }, 80); }
  var hot = window.claude && window.claude.hot;
  if (hot && hot.snapshot) hot.snapshot(function () { return { r: cur, f: FV, y: Math.round(window.scrollY) }; });
  if (hot && hot.ready) hot.ready(start); else start(hot && hot.data);
})();
