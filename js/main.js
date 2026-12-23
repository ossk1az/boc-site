/* Bridge of Conflict — отрисовка страницы из window.content.
   Тексты правятся в js/content.js, здесь только логика. */
(function () {
  'use strict';
  var c = window.content;
  if (!c) return;

  /* ---------- помощники ---------- */
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  // Экранирует текст, подставляет {client}/{server}, `код` и подсвечивает <ЗАПОЛНИТЬ: ...>
  function fmt(s) {
    var t = String(s == null ? '' : s)
      .replace(/\{client\}/g, c.links.client)
      .replace(/\{server\}/g, c.links.server);
    return esc(t)
      .replace(/`([^`]+)`/g, '<code>$1</code>')
      .replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>')
      .replace(/&lt;ЗАПОЛНИТЬ[^&]*&gt;(:&lt;[^&]*&gt;)?/g, '<mark class="todo">$&</mark>');
  }
  function isTodo(url) { return !url || /^\s*</.test(url); }
  function linkAttrs(url) {
    if (isTodo(url)) return 'href="#" data-todo title="' + esc(c.ui.todoLink) + '"';
    // GoatCounter: нажатия на скачивание лаунчера, Discord и YouTube считаются как события
    var ev = /BoC-Launcher\.exe/.test(url) ? 'download-launcher' : /discord\./.test(url) ? 'discord' : /youtube\.com/.test(url) ? 'youtube' : '';
    return 'href="' + esc(url) + '" target="_blank" rel="noopener"' + (ev ? ' data-goatcounter-click="' + ev + '"' : '');
  }
  // Заглушка под картинку: исчезает сама, когда файл появляется в img/
  function ph(image, cls, eager) {
    if (!image) return '';
    return '<figure class="ph ' + (cls || '') + '">' +
      '<img src="' + esc(image.src) + '" alt="' + esc(image.note) + '" loading="' + (eager ? 'eager' : 'lazy') + '" decoding="async">' +
      '<figcaption><span class="ph__label">' + esc(c.ui.placeholder) + '</span>' +
      '<code>' + esc(image.src) + '</code> — ' + esc(image.note) + '</figcaption></figure>';
  }
  var ORNAMENT = '<div class="ornament" aria-hidden="true"><span></span><i></i><span></span></div>';
  function head(o, id) {
    return '<div class="section__head reveal"><h2 id="' + id + '-title">' + esc(o.title) + '</h2>' + ORNAMENT +
      (o.lead ? '<p class="section__lead">' + fmt(o.lead) + '</p>' : '') + '</div>';
  }
  function section(id, cls, inner) {
    return '<section class="section ' + cls + '" id="' + id + '" aria-labelledby="' + id + '-title"><div class="wrap">' + inner + '</div></section>';
  }
  function list(arr, fn) { return arr.map(fn).join(''); }

  var PAGE = document.body.getAttribute('data-page') || 'home';
  // 2026-12-19: two languages - the English home (index.html, js/content.en.js over js/content.js) and the Russian site
  // (ru.html + the other pages). HOME = the home page of this language; the EN | RU switch remembers the choice.
  // Since 2026-12-19 every page has an English twin: <page>.en.html (js/content.en.js over js/content.js), made by tools/pages.py.
  var LANG = c.lang || 'ru', HOME = LANG === 'en' ? 'index.html' : 'ru.html';
  function pageUrl(p, lang) { // the page p in the language lang (default: this one)
    lang = lang || LANG;
    if (p === 'home') return lang === 'en' ? 'index.html' : 'ru.html';
    return p + (lang === 'en' ? '.en.html' : '.html');
  }
  function langSwitch() {
    return '<div class="lang" role="group" aria-label="' + esc(c.ui.language || 'Language') + '">' +
      '<a href="' + pageUrl(PAGE, 'en') + '" hreflang="en" lang="en" data-lang="en"' + (LANG === 'en' ? ' aria-current="true"' : '') + '>EN</a>' +
      '<a href="' + pageUrl(PAGE, 'ru') + '" hreflang="ru" lang="ru" data-lang="ru"' + (LANG === 'ru' ? ' aria-current="true"' : '') + '>RU</a></div>';
  }

  /* ---------- шапка ---------- */
  var h = c.header;
  document.getElementById('header').innerHTML =
    '<div class="wrap header__in">' +
      '<a class="logo" href="' + HOME + '">' + esc(h.logo) + '</a>' +
      '<nav class="nav" id="nav" aria-label="' + esc(c.ui.menu || 'Основное меню') + '">' +
        list(h.menu, function (m) { return '<a href="' + esc(m.href) + '"' + (m.page === PAGE ? ' aria-current="page"' : '') + '>' + esc(m.text) + '</a>'; }) +
        '<a class="nav__discord" ' + linkAttrs(c.links.discord) + '>' + esc(h.discord) + '</a>' +
      '</nav>' +
      '<div class="header__cta">' + langSwitch() +
        '<a class="btn btn--fire btn--sm" href="' + HOME + '#start">' + esc(h.play) + '</a>' +
        '<a class="btn btn--ghost btn--sm header__discord" ' + linkAttrs(c.links.discord) + '>' + esc(h.discord) + '</a>' +
        '<button class="burger" id="burger" aria-controls="nav" aria-expanded="false" aria-label="' + esc(c.ui.menuOpen) + '"><span></span><span></span><span></span></button>' +
      '</div>' +
    '</div>';

  /* ---------- секции: каждая страница сайта собирает свои (content.pages) ---------- */
  var b = c.battle, hol = c.holidays, S = {};
  S.hero = function () {
    var html = '';
    // Hero
    html += '<section class="hero" id="top">' +
      ph(c.hero.image, 'ph--hero', true) +
      '<div class="hero__glow" aria-hidden="true"><i></i><i></i></div>' +
      '<div class="wrap hero__in">' +
        '<p class="eyebrow">' + esc(c.hero.eyebrow) + '</p>' +
        '<h1>' + esc(c.hero.title) + '</h1>' + ORNAMENT +
        '<p class="hero__sub">' + fmt(c.hero.subtitle) + '</p>' +
        '<div class="hero__btns">' +
          '<a class="btn btn--fire" href="' + HOME + '#start">' + esc(c.hero.btnPlay) + '</a>' +
          '<a class="btn btn--ghost" ' + linkAttrs(c.links.discord) + '>' + esc(c.hero.btnDiscord) + '</a>' +
          (c.links.vote && c.hero.btnVote ? '<a class="btn btn--ghost" ' + linkAttrs(c.links.vote) + '>' + esc(c.hero.btnVote) + '</a>' : '') +
        '</div>' +
        (c.links.vote && c.hero.voteNote ? '<p class="hero__vote">' + (c.links.voteBanner ? '<a ' + linkAttrs(c.links.vote) + ' data-goatcounter-click="vote-banner"><img src="' + c.links.voteBanner + '" alt="Vote for Bridge of Conflict on TopG" width="728" height="90"></a> ' : '') + fmt(c.hero.voteNote) + '</p>' : '') +
        '<div class="timer" id="timer" role="timer" aria-live="off">' +
          '<p class="timer__label" id="timer-label">' + esc(b.labelNext) + '</p>' +
          '<div class="timer__digits">' +
            list([0, 1, 2], function (i) {
              return '<div class="timer__cell"><b id="t' + i + '">--</b><span>' + esc(b.units[i]) + '</span></div>';
            }) +
          '</div>' +
          '<p class="timer__note">' + esc(b.schedule) + '<span id="timer-local"></span></p>' +
        '</div>' +
      '</div></section>';
    return html;
  };

  S.live = function () {
    var html = '';
    // Сервер сейчас (заполняется из stats.json)
    html += section('live', '', head(c.live, 'live') +
      '<div class="live" id="live-body" aria-live="polite"><p class="live__msg">' + esc(c.live.loading) + '</p></div>');
    return html;
  };

  S.fame = function () {
    // Зал славы (заполняется из stats.json вместе со статистикой; без данных раздел скрыт)
    if (!c.fame) return '';
    return section('fame', 'section--alt', head(c.fame, 'fame') + '<div class="live" id="fame-body"></div>').replace('<section ', '<section hidden ');
  };

  S.videos = function () {
    var html = '';
    // Видео (заполняется из data/videos.json; без роликов раздел скрыт)
    if (c.videos) html += section('videos', '', head(c.videos, 'videos') + '<div id="videos-body"></div>').replace('<section ', '<section hidden ');
    return html;
  };

  S.about = function () {
    var html = '';
    // О сервере
    html += section('about', '', head(c.about, 'about') +
      '<div class="grid grid--4">' + list(c.about.items, function (it) {
        return '<article class="slab tile reveal"><div class="medal" aria-hidden="true">' + it.icon + '</div>' +
          '<h3>' + esc(it.title) + '</h3><p>' + fmt(it.text) + '</p></article>';
      }) + '</div>');
    return html;
  };

  S.factions = function () {
    var html = '';
    // Фракции
    var f = c.factions;
    html += section('factions', 'section--alt', head(f, 'factions') +
      '<div class="grid grid--3">' + list(f.items, function (it) {
        return '<article class="slab faction faction--' + esc(it.id) + ' reveal">' +
          ph(it.image, 'ph--card') +
          '<div class="faction__body">' +
            '<h3><span aria-hidden="true">' + it.icon + '</span> ' + esc(it.name) + '</h3>' +
            '<p>' + fmt(it.text) + '</p>' +
            '<dl>' +
              '<div><dt>' + esc(f.labels.base) + '</dt><dd>' + fmt(it.base) + '</dd></div>' +
              '<div><dt>' + esc(f.labels.classes) + '</dt><dd class="chips">' + list(it.classes, function (x) { return '<span>' + esc(x) + '</span>'; }) + '</dd></div>' +
              '<div><dt>' + esc(f.labels.enemy) + '</dt><dd><strong>' + esc(it.enemy) + '</strong></dd></div>' +
            '</dl>' +
            (it.extra ? '<p class="faction__extra">' + fmt(it.extra) + '</p>' : '') +
          '</div></article>';
      }) + '</div>' +
      '<div class="balance slab reveal">' +
        '<h3>' + esc(f.balanceTitle) + '</h3>' +
        '<div class="balance__bar" aria-hidden="true">' + list(f.shares, function (s) {
          return '<span class="bg-' + esc(s.id) + '" style="flex:' + Number(s.value) + '"><b>' + esc(s.name) + '</b> ' + esc(s.label) + '</span>';
        }) + '</div>' +
        '<p>' + fmt(f.balance) + '</p>' +
      '</div>');
    return html;
  };

  S.classes = function () {
    var html = '';
    // Классы
    var k = c.classes;
    html += section('classes', '', head(k, 'classes') +
      '<p class="swipe-hint" aria-hidden="true">' + esc(k.labels.swipe) + '</p>' +
      '<div class="classes" tabindex="0" aria-label="' + esc(k.title) + '">' + list(k.items, function (it) {
        var out = it.factions.length === 1 && it.factions[0] === 'outcasts';
        return '<article class="slab class ' + (out ? 'class--outcasts' : '') + ' reveal">' +
          '<header><div class="medal" aria-hidden="true">' + it.icon + '</div>' +
            '<div><h3>' + esc(it.name) + '</h3><p class="class__role">' + esc(it.role) + '</p></div></header>' +
          '<p class="tags">' + list(it.factions, function (id) {
            return '<span class="tag tag--' + esc(id) + '">' + esc(k.factionNames[id]) + '</span>';
          }) + '</p>' +
          '<ul class="stats">' + list(Object.keys(it.stats), function (s) {
            return '<li><span>' + esc(s) + '</span><i><u style="width:' + Math.min(100, it.stats[s] / k.statMax * 100) + '%"></u></i><b>' + esc(it.stats[s]) + '</b></li>';
          }) + '</ul>' +
          '<h4>' + esc(k.labels.skills) + '</h4>' +
          '<p class="chips chips--skills">' + list(it.skills, function (s) { return '<span>' + esc(s) + '</span>'; }) + '</p>' +
          '<ul class="proscons">' +
            list(it.pros, function (p) { return '<li class="pro">' + fmt(p) + '</li>'; }) +
            list(it.cons, function (p) { return '<li class="con">' + fmt(p) + '</li>'; }) +
          '</ul>' + (it.more ? '<p class="class__more"><a href="' + esc(it.more.href) + '">' + esc(it.more.text) + ' →</a></p>' : '') + '</article>';
      }) + '</div>' +
      '<p class="note reveal">' + fmt(k.note) + '</p>');
    return html;
  };

  S.magic = function () {
    // Магия классов: на каждую школу - правила сервера, таблица заклинаний, советы
    var mg = c.magic, L = mg.labels, html = '';
    mg.schools.forEach(function (sc, i) {
      var reag = sc.spells.some(function (x) { return x.reagents; });
      html += section(sc.id, i % 2 ? 'section--alt' : '', head({ title: sc.icon + ' ' + sc.title, lead: sc.lead }, sc.id) +
        '<div class="slab reveal magic__rules"><h3>' + esc(L.rules) + '</h3><ul class="bullets">' +
          list(sc.rules, function (t) { return '<li>' + fmt(t) + '</li>'; }) + '</ul></div>' +
        '<div class="magic__wrap reveal"><table class="spells">' +
          '<thead><tr><th>' + esc(L.spell) + '</th><th class="num">' + esc(L.mana) + '</th><th class="num">' + esc(L.skill) + '</th>' +
            (reag ? '<th>' + esc(L.reagents) + '</th>' : '') + '<th>' + esc(L.effect) + '</th></tr></thead><tbody>' +
          list(sc.spells, function (x) {
            return '<tr><td data-l="' + esc(L.spell) + '"><b>' + esc(x.name) + '</b><span class="spells__words">' + esc(x.words) + '</span></td>' +
              '<td class="num" data-l="' + esc(L.mana) + '">' + esc(x.mana) + '</td><td class="num" data-l="' + esc(L.skill) + '">' + esc(x.skill) + '</td>' +
              (reag ? '<td data-l="' + esc(L.reagents) + '">' + esc(x.reagents || '') + '</td>' : '') +
              '<td data-l="' + esc(L.effect) + '">' + fmt(x.text) + '</td></tr>';
          }) + '</tbody></table></div>' +
        '<div class="slab reveal magic__tips"><h3>' + esc(L.tips) + '</h3><ul class="bullets">' +
          list(sc.tips, function (t) { return '<li>' + fmt(t) + '</li>'; }) + '</ul></div>');
    });
    return html;
  };

  S.events = function () {
    var html = '';
    // События
    html += section('events', 'section--alt', head(c.events, 'events') +
      '<div class="grid grid--4 events">' + list(c.events.items, function (it) {
        return '<article class="slab event ' + (it.featured ? 'event--featured ' : '') + (it.wide ? 'event--wide ' : '') + 'reveal">' +
          (it.image ? ph(it.image, 'ph--card') : '') +
          '<div class="event__body">' +
            '<div class="event__top"><div class="medal" aria-hidden="true">' + it.icon + '</div>' +
            '<div><h3>' + esc(it.name) + '</h3><p class="event__when">' + esc(it.when) + '</p></div></div>' +
            '<p>' + fmt(it.text) + '</p>' +
            (it.points ? '<ul class="bullets">' + list(it.points, function (p) { return '<li>' + fmt(p) + '</li>'; }) + '</ul>' : '') +
          '</div></article>';
      }) + '</div>' +
      '<div class="bridge-video" id="bridge-video" hidden></div>');
    return html;
  };

  S.dungeon = function () {
    var html = '';
    // Подземелье
    var dg = c.dungeon;
    if (dg) {
      html += section('dungeon', '', head(dg, 'dungeon') +
        '<p class="note reveal dungeon__when">🕕 ' + fmt(dg.when) + '</p>' +
        '<div class="grid grid--4">' + list(dg.items, function (it) {
          return '<article class="slab tile reveal"><div class="medal" aria-hidden="true">' + it.icon + '</div>' +
            '<h3>' + esc(it.title) + '</h3><p>' + fmt(it.text) + '</p></article>';
        }) + '</div>' +
        '<h3 class="dungeon__sub reveal">' + esc(dg.bossesTitle) + '</h3>' +
        '<div class="bosses reveal">' + list(dg.bosses, function (b) {
          return '<div class="slab boss"><span class="boss__icon" aria-hidden="true">' + b.icon + '</span><div><b>' + esc(b.name) + '</b><small>' + esc(b.text) + '</small></div></div>';
        }) + '</div>' +
        '<p class="note reveal">' + fmt(dg.reward) + '</p>');
    }
    return html;
  };

  S.siege = function () {
    var html = '';
    // Осада Британии
    var sg = c.siege;
    if (sg) {
      html += section('siege', 'section--alt', head(sg, 'siege') +
        '<p class="note reveal dungeon__when">🛡️ ' + fmt(sg.when) + '</p>' +
        '<div class="grid grid--4">' + list(sg.items, function (it) {
          return '<article class="slab tile reveal"><div class="medal" aria-hidden="true">' + it.icon + '</div>' +
            '<h3>' + esc(it.title) + '</h3><p>' + fmt(it.text) + '</p></article>';
        }) + '</div>' +
        '<h3 class="dungeon__sub reveal">' + esc(sg.armyTitle) + '</h3>' +
        '<div class="bosses reveal">' + list(sg.army, function (b) {
          return '<div class="slab boss"><span class="boss__icon" aria-hidden="true">' + b.icon + '</span><div><b>' + esc(b.name) + '</b><small>' + esc(b.text) + '</small></div></div>';
        }) + '</div>' +
        '<p class="note reveal">' + fmt(sg.marshal) + '</p>' +
        '<p class="note reveal">' + fmt(sg.reward) + '</p>');
    }
    return html;
  };

  S.houses = function () {
    var ho = c.houses;
    if (!ho) return '';
    var html = section('houses', '', head(ho, 'houses') +
      '<div class="houses__intro">' + ph(ho.image, 'ph--box reveal') +
      '<div class="grid grid--2">' + list(ho.items, function (it) {
        return '<article class="slab tile reveal"><div class="medal" aria-hidden="true">' + it.icon + '</div>' +
          '<h3>' + esc(it.title) + '</h3><p>' + fmt(it.text) + '</p></article>';
      }) + '</div></div>' +
      (ho.route ? '<h3 class="dungeon__sub reveal" id="houses-route">' + esc(ho.routeTitle) + '</h3>' +
        '<div class="houses__route">' + ph(ho.routeImage, 'ph--box reveal') +
        '<ol class="steps houses__steps">' + list(ho.route, function (st, i) {
          return '<li class="slab step reveal"><span class="step__n" aria-hidden="true">' + (i + 1) + '</span><div><p>' + fmt(st) + '</p></div></li>';
        }) + '</ol></div>' +
        '<p class="note reveal">' + fmt(ho.routeNote) + '</p>' : '') +
      '<h3 class="dungeon__sub reveal">' + esc(ho.plotsTitle) + '</h3>' +
      '<div class="grid grid--3">' + list(ho.plots, function (p) {
        return '<article class="slab tile plot reveal"><h3>' + esc(p.name) + ' <small>' + esc(p.size) + '</small></h3>' +
          '<p class="plot__count">' + esc(p.count) + '</p><p>' + esc(p.foundation) + '</p>' +
          '<p class="plot__price">' + esc(p.price) + ' <small>' + esc(c.ui.gold) + '</small></p><p class="plot__ready">' + esc(p.ready) + '</p></article>';
      }) + '</div>' +
      '<p class="note reveal">' + fmt(ho.plotsNote) + '</p>' +
      '<h3 class="dungeon__sub reveal">' + esc(ho.customTitle) + '</h3>' +
      '<div class="slab reveal houses__custom"><ul class="bullets">' + list(ho.custom, function (t) { return '<li>' + fmt(t) + '</li>'; }) + '</ul></div>');
    html += section('houses-ready', 'section--alt', head({ title: ho.readyTitle, lead: ho.readyLead }, 'houses-ready') +
      list(ho.groups, function (g) {
        return '<h3 class="dungeon__sub reveal">' + esc(g.title) + '</h3>' +
          '<div class="houses">' + list(g.houses, function (h) {
            return '<figure class="slab house reveal"><img src="img/houses/' + esc(h.img) + '.webp" alt="' + esc(h.name) + '" loading="lazy" decoding="async">' +
              '<figcaption><b>' + esc(h.name) + '</b><span class="house__meta">' + esc(h.size) + ' · ' + esc(h.price) + ' ' + esc(c.ui.gold) + '</span></figcaption></figure>';
          }) + '</div>';
      }));
    html += section('houses-buy', '', head({ title: ho.stepsTitle }, 'houses-buy') +
      '<ol class="steps houses__steps">' + list(ho.steps, function (st, i) {
        return '<li class="slab step reveal"><span class="step__n" aria-hidden="true">' + (i + 1) + '</span><div><p>' + fmt(st) + '</p></div></li>';
      }) + '</ol>');
    // 212: обстановка, редкий декор, живые растения
    if (ho.shops) {
      html += section('houses-furnish', 'section--alt', head({ title: ho.furnishTitle, lead: ho.furnishLead }, 'houses-furnish') +
        '<div class="grid grid--2 houses__pics">' + list(ho.furnishImages, function (im) { return ph(im, 'ph--box reveal'); }) + '</div>' +
        '<div class="grid grid--3">' + list(ho.shops, function (it) {
          return '<article class="slab tile reveal"><div class="medal" aria-hidden="true">' + it.icon + '</div>' +
            '<h3>' + esc(it.title) + '</h3><p>' + fmt(it.text) + '</p><p class="plot__price">' + esc(it.price) + ' <small>' + esc(c.ui.gold) + '</small></p></article>';
        }) + '</div>' +
        '<h3 class="dungeon__sub reveal">' + esc(ho.placeTitle) + '</h3>' +
        '<ol class="steps houses__steps">' + list(ho.place, function (st, i) {
          return '<li class="slab step reveal"><span class="step__n" aria-hidden="true">' + (i + 1) + '</span><div><p>' + fmt(st) + '</p></div></li>';
        }) + '</ol>' +
        '<h3 class="dungeon__sub reveal" id="houses-rare">' + esc(ho.rareTitle) + '</h3>' +
        '<p class="note reveal">' + fmt(ho.rareLead) + '</p>' + ph(ho.rareImage, 'ph--rare reveal houses__strip') +
        '<div class="slab reveal houses__custom"><ul class="bullets">' + list(ho.rareHow, function (t) { return '<li>' + fmt(t) + '</li>'; }) + '</ul></div>');
      html += section('houses-plants', '', head({ title: ho.plantsTitle, lead: ho.plantsLead }, 'houses-plants') +
        ph(ho.plantsImage, 'ph--plants reveal houses__strip') +
        '<p class="note reveal">' + fmt(ho.plantsBuy) + '</p>' +
        '<ol class="steps houses__steps">' + list(ho.plantsSteps, function (st, i) {
          return '<li class="slab step reveal"><span class="step__n" aria-hidden="true">' + (i + 1) + '</span><div><p>' + fmt(st) + '</p></div></li>';
        }) + '</ol>' +
        '<h3 class="dungeon__sub reveal">' + esc(ho.careTitle) + '</h3>' +
        '<div class="grid grid--2">' + list(ho.care, function (it) {
          return '<article class="slab tile reveal"><h3>' + esc(it.name) + '</h3><p>' + fmt(it.text) + '</p></article>';
        }) + '</div>' +
        '<p class="note reveal">' + fmt(ho.plantsNote) + '</p>');
    }
    return html;
  };

  S.updates = function () {
    var html = '';
    // Обновления (список выкладывает сервер: updates.json)
    if (c.updates) {
      html += section('updates', '', head(c.updates, 'updates') +
        '<div id="updates-body" aria-live="polite"><p class="live__msg">' + esc(c.updates.loading) + '</p></div>');
    }
    return html;
  };

  S.death = function () {
    var html = '';
    // Смерть и долг
    html += section('death', 'section--alt', '<div class="parchment reveal">' +
      '<p class="parchment__kicker">' + esc(c.death.kicker) + '</p>' +
      '<h2 id="death-title">' + esc(c.death.title) + '</h2>' +
      '<ul>' + list(c.death.items, function (t) { return '<li>' + fmt(t) + '</li>'; }) + '</ul></div>');
    return html;
  };

  S.holidays = function () {
    var html = '';
    // Праздники
    html += section('holidays', '', head(hol, 'holidays') +
      '<ol class="calendar reveal" id="calendar" tabindex="0" aria-label="' + esc(hol.title) + '">' + list(hol.items, function (it, i) {
        return '<li class="slab holiday" data-i="' + i + '"><span class="holiday__badge"></span>' +
          '<div class="holiday__icon" aria-hidden="true">' + it.icon + '</div>' +
          '<h3>' + esc(it.name) + '</h3><p>' + fmt(it.when) + '</p></li>';
      }) + '</ol>' +
      '<p class="note reveal">' + fmt(hol.note) + '</p><p class="note note--dim reveal">❄ ' + fmt(hol.weather) + '</p>');
    return html;
  };

  S.veterans = function () {
    var html = '';
    // Ветераны
    var v = c.veterans;
    html += section('veterans', 'section--alt', '<div class="veterans">' +
      '<div class="reveal">' + '<h2 id="veterans-title">' + esc(v.title) + '</h2>' + ORNAMENT +
        '<p>' + fmt(v.text) + '</p>' +
        '<h4>' + esc(v.milestonesLabel) + '</h4>' +
        '<p class="chips chips--gold">' + list(v.milestones, function (m) { return '<span>' + esc(m) + '</span>'; }) + '</p>' +
        '<p class="note note--left">' + fmt(v.note) + '</p></div>' +
      '<div class="reveal">' + ph(v.image, 'ph--box') + '</div></div>');
    return html;
  };

  S.start = function () {
    var html = '';
    // Как начать
    var s = c.start;
    html += section('start', '', head(s, 'start') +
      '<div class="start">' +
        '<ol class="steps">' + list(s.steps, function (st, i) {
          return '<li class="slab step reveal"><span class="step__n" aria-hidden="true">' + (i + 1) + '</span>' +
            '<div><h3>' + esc(st.title) + '</h3><p>' + fmt(st.text) + '</p>' +
            (i === 0 && !isTodo(c.links.client) ? '<p><a class="btn btn--ghost btn--sm" ' + linkAttrs(c.links.client) + '>' + esc(c.footer.client) + '</a>' +
              (c.links.orionGuide ? ' <a class="btn btn--ghost btn--sm" href="' + esc(c.links.orionGuide) + '">' + esc(c.header.orionGuide) + '</a>' : '') + '</p>' : '') +
            '</div></li>';
        }) + '</ol>' +
        '<aside class="slab commands reveal"><h3>' + esc(s.commandsTitle) + '</h3>' +
          '<dl>' + list(s.commands, function (x) {
            return '<div><dt><code>' + esc(x.cmd) + '</code></dt><dd>' + fmt(x.text) + '</dd></div>';
          }) + '</dl>' +
          '<p class="commands__all"><a href="' + pageUrl('commands') + '">' + esc(s.commandsAll) + '</a></p>' +
          '<h4>' + esc(s.chatTitle) + '</h4><p>' + fmt(s.chatTip) + '</p></aside>' +
      '</div>');
    return html;
  };

  S.commands = function () {
    var html = '';
    // Все команды игрока
    var cm = c.commands;
    if (cm) {
      html += section('commands', 'section--alt', head(cm, 'commands') +
        '<div class="cmdgroups">' + list(cm.groups, function (g) {
          return '<div class="slab cmdgroup reveal"><h3>' + esc(g.title) + '</h3><dl>' + list(g.items, function (x) {
            return '<div><dt><code>' + esc(x.cmd) + '</code></dt><dd>' + fmt(x.text) + '</dd></div>';
          }) + '</dl></div>';
        }) + '</div>');
    }
    return html;
  };

  S.rules = function () {
    var html = '';
    // Правила
    html += section('rules', 'section--alt', head(c.rules, 'rules') +
      '<div class="accordion reveal">' + list(c.rules.items, function (r, i) {
        return '<details class="slab"><summary><span class="acc__n">' + (i + 1) + '</span>' + esc(r.title) + '</summary><p>' + fmt(r.text) + '</p></details>';
      }) + '</div>');
    return html;
  };

  S.faq = function () {
    var html = '';
    // FAQ
    html += section('faq', '', head(c.faq, 'faq') +
      '<div class="accordion reveal">' + list(c.faq.items, function (q) {
        return '<details class="slab"><summary>' + esc(q.q) + '</summary><p>' + fmt(q.a) + '</p></details>';
      }) + '</div>');
    return html;
  };

  // Главная: сервер прямо сейчас (заполняется из stats.json)
  S.pulse = function () {
    return '<div class="pulse" id="pulse" hidden><div class="wrap pulse__in" id="pulse-body"></div></div>';
  };
  // Главная: справочник
  S.guide = function () {
    var g = c.guide;
    return section('guide', 'section--alt', head(g, 'guide') +
      '<div class="grid grid--3">' + list(g.items, function (it) {
        return '<a class="slab tile guide reveal" href="' + esc(it.href) + '"><div class="medal" aria-hidden="true">' + it.icon + '</div>' +
          '<h3>' + esc(it.title) + ' →</h3><p>' + fmt(it.text) + '</p></a>';
      }) + '</div>');
  };

  var pg = (c.pages && c.pages[PAGE]) || { sections: ['hero'] };
  var html = '';
  if (PAGE !== 'home') {
    html += '<section class="pagehead" id="top"><div class="wrap"><p class="eyebrow">' + esc(c.hero.eyebrow) + '</p>' +
      '<h1>' + esc(pg.title) + '</h1>' + ORNAMENT + (pg.lead ? '<p class="section__lead">' + fmt(pg.lead) + '</p>' : '') + '</div></section>';
  }
  pg.sections.forEach(function (k) { if (S[k]) html += S[k](); });
  document.getElementById('main').innerHTML = html;

  // Подвал
  var ft = c.footer;
  document.getElementById('footer').innerHTML = '<div class="wrap">' +
    '<a class="logo" href="' + HOME + '">' + esc(h.logo) + '</a>' + ORNAMENT +
    // YouTube-канал сервера: значок YouTube + ссылка (нужно для проверки YouTube API у Google)
    '<p class="footer__yt"><a class="yt-link" ' + linkAttrs(c.links.youtube) + '>' +
      '<svg class="yt-icon" viewBox="0 0 28 20" aria-hidden="true"><rect width="28" height="20" rx="5" fill="#FF0000"/>' +
      '<path d="M11 5.5v9l8-4.5z" fill="#FFF"/></svg>' +
      '<span>' + esc(ft.youtube) + '</span></a></p>' +
    // 262: the TopG banner (the official badge of the server; a vote with the character name in TopG's field pays in the game)
    (c.links.vote && c.links.voteBadge ? '<p class="footer__vote"><a ' + linkAttrs(c.links.vote) + ' data-goatcounter-click="vote-banner">' +
      '<img src="' + c.links.voteBadge + '" alt="' + esc(ft.voteAlt || 'Vote for Bridge of Conflict on TopG') + '" width="88" height="31" loading="lazy"></a>' +
      (ft.voteHint ? '<span>' + fmt(ft.voteHint) + '</span>' : '') + '</p>' : '') +
    '<p class="footer__links">' +
      '<a ' + linkAttrs(c.links.discord) + '>' + esc(ft.discord) + '</a>' +
      '<a ' + linkAttrs(c.links.client) + '>' + esc(ft.client) + '</a>' +
      '<a href="' + pageUrl('privacy') + '">' + esc(c.ui.privacy || 'Конфиденциальность') + '</a>' +
      '<a href="' + pageUrl('terms') + '">' + esc(c.ui.terms || 'Условия') + '</a>' +
      '<a href="#top">' + esc(c.ui.toTop) + ' ↑</a></p>' +
    '<p>' + esc(ft.time) + '. ' + esc(ft.timeNow) + ' <b id="server-time">--:--</b></p>' +
    '<p class="footer__legal">' + fmt(ft.legal) + '</p></div>';

  /* ---------- картинки-заглушки ---------- */
  Array.prototype.forEach.call(document.querySelectorAll('.ph img'), function (img) {
    function ok() { if (img.naturalWidth > 0) img.parentNode.classList.add('ph--loaded'); }
    function fail() { if (img.parentNode) img.parentNode.removeChild(img); }
    if (img.complete) { img.naturalWidth > 0 ? ok() : fail(); }
    else { img.addEventListener('load', ok); img.addEventListener('error', fail); }
  });

  /* ---------- незаполненные ссылки ---------- */
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[data-todo]');
    if (a) e.preventDefault();
  });

  /* ---------- язык: EN | RU запоминается (index.html сам уводит на ru.html, если выбран русский) ---------- */
  Array.prototype.forEach.call(document.querySelectorAll('.lang a[data-lang]'), function (a) {
    a.addEventListener('click', function () { try { localStorage.setItem('boc-lang', a.getAttribute('data-lang')); } catch (e) {} });
  });

  /* ---------- мобильное меню ---------- */
  var burger = document.getElementById('burger');
  var header = document.getElementById('header');
  function setMenu(open) {
    header.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  burger.addEventListener('click', function () { setMenu(!header.classList.contains('is-open')); });
  document.getElementById('nav').addEventListener('click', function (e) { if (e.target.tagName === 'A') setMenu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
  function onScroll() { header.classList.toggle('is-scrolled', window.scrollY > 20); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- появление блоков ---------- */
  var reveals = document.querySelectorAll('.reveal');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !('IntersectionObserver' in window)) {
    Array.prototype.forEach.call(reveals, function (el) { el.classList.add('is-in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    Array.prototype.forEach.call(reveals, function (el) { io.observe(el); });
  }

  /* ---------- главная: сервер прямо сейчас ---------- */
  (function () {
    var P = c.pulse, box = document.getElementById('pulse-body');
    if (!P || !box || !c.live) return;
    var x = new XMLHttpRequest();
    x.open('GET', c.live.url + '?t=' + Math.floor(Date.now() / 300000));
    x.timeout = 15000;
    x.onload = function () {
      var d;
      try { if (x.status !== 200) throw 0; d = JSON.parse(x.responseText); } catch (e) { return; }
      var ago = (Date.now() - new Date(d.updated).getTime()) / 60000;
      if (!(ago < (d.intervalMinutes || 15) * 2 + 10)) return; // старые данные - не показываем
      SIEGE = d.siege || null; tick();
      var FID = { order: 'order', chaos: 'chaos', outcast: 'outcasts' }, it = [];
      it.push('<span class="pulse__on"><i></i>' + esc(P.online) + ': <b>' + d.server.players + '</b> <small>(' + esc(P.peak) + ' ' + d.server.peakAll + ')</small></span>');
      if (d.siege && d.siege.running) it.push('<span class="pulse__hot">🛡️ ' + esc(P.siegeLive) + '</span>');
      else if (d.bridge && d.bridge.active) it.push('<span class="pulse__hot">🌉 ' + esc(P.bridgeLive) + '</span>');
      else if (d.bridge && d.bridge.keepers) it.push('<span>🌉 ' + esc(P.keepers) + ': <span class="tag tag--' + esc(FID[d.bridge.keepers] || d.bridge.keepers) + '">' + esc((P.factionNames && P.factionNames[d.bridge.keepers]) || d.bridge.keepersName) + '</span></span>');
      if (d.dungeon && d.dungeon.enabled && d.dungeon.state && d.dungeon.state !== 'idle') it.push('<span class="pulse__hot">🏰 ' + esc(P.dungeon) + ' ' + esc(P.dungeonOpen) + '</span>');
      it.push('<a href="' + pageUrl('stats') + '">' + esc(P.more) + ' →</a>');
      box.innerHTML = it.join('');
      document.getElementById('pulse').hidden = false;
    };
    x.send();
  })();

  /* ---------- статистика сервера ---------- */
  (function () {
    var L = c.live, body = document.getElementById('live-body');
    if (!body || !L || !L.url) return;
    var FID = { order: 'order', chaos: 'chaos', outcast: 'outcasts' };
    function when(iso, withDate) {
      var d = new Date(iso);
      if (isNaN(d)) return '';
      try {
        return d.toLocaleString(LANG === 'en' ? 'en-GB' : 'ru-RU', withDate
          ? { timeZone: c.battle.timeZone, day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' }
          : { timeZone: c.battle.timeZone, hour: '2-digit', minute: '2-digit' });
      } catch (e) { return d.toLocaleString(LANG === 'en' ? 'en-GB' : 'ru-RU'); }
    }
    function tag(id, name) { return '<span class="tag tag--' + esc(FID[id] || id) + '">' + esc(name) + '</span>'; }
    function bar(pct, id) { return '<i class="live__bar"><u class="bg-' + esc(FID[id] || id) + '" style="width:' + Math.max(0, Math.min(100, pct)) + '%"></u></i>'; }
    function card(icon, title, inner) {
      return '<article class="slab live__card"><div class="event__top"><div class="medal" aria-hidden="true">' + icon + '</div><h3>' + esc(title) + '</h3></div>' + inner + '</article>';
    }
    function names(list) { var o = {}; list.forEach(function (f) { o[f.id] = f.name; }); return o; }
    function render(d) {
      var ago = Math.max(0, Math.round((Date.now() - new Date(d.updated).getTime()) / 60000));
      var stale = ago > (d.intervalMinutes || 15) * 2 + 10;
      var s = d.server, h = '';
      h += '<p class="live__status ' + (stale ? 'is-stale' : 'is-ok') + '"><i></i>' +
        esc(L.updated) + ': ' + (ago < 1 ? esc(L.justNow) : ago + ' ' + esc(L.minAgo)) +
        (stale ? ' · ' + esc(L.stale) : '') + '</p>';
      h += '<div class="live__tiles">' +
        '<div class="slab live__tile"><b>' + s.players + '</b><span>' + esc(L.tiles.online) + '</span></div>' +
        '<div class="slab live__tile"><b>' + s.peakToday + '</b><span>' + esc(L.tiles.peakToday) + '</span></div>' +
        '<div class="slab live__tile"><b>' + s.peakAll + '</b><span>' + esc(L.tiles.peakAll) + (s.peakAllDate ? ' · ' + esc(s.peakAllDate.split('-').reverse().join('.')) : '') + '</span></div>' +
        '<div class="slab live__tile"><b>' + s.characters + '</b><span>' + esc(L.characters) + ' · ' + s.accounts + ' ' + esc(L.accounts) + '</span></div>' +
      '</div>';
      var up = s.uptimeMinutes, U = L.units || { d: 'д', h: 'ч', min: 'мин' },
        upText = (up >= 1440 ? Math.floor(up / 1440) + ' ' + U.d + ' ' : '') + (Math.floor(up / 60) % 24) + ' ' + U.h + ' ' + (up % 60) + ' ' + U.min;
      h += '<p class="live__uptime">' + esc(L.uptime) + ' ' + esc(upText) + '</p>';

      var fn = names(d.factions.list), cards = '';
      if (L.factionNames) for (var fk in L.factionNames) fn[fk] = L.factionNames[fk]; // the English pages: the names from the server are Russian
      // мост
      var br = d.bridge, bi = '';
      bi += br.active ? '<p class="live__big live__hot">' + esc(L.bridge.live) + '</p><p class="live__score">' + tag('order', fn.order) + ' <b>' + br.orderScore + '</b> : <b>' + br.chaosScore + '</b> ' + tag('chaos', fn.chaos) + '</p>'
        : '<p>' + esc(L.bridge.next) + ' <b>' + esc(br.time) + '</b></p>';
      bi += '<p class="live__row">' + esc(L.bridge.keepers) + ': ' + (br.keepers ? tag(br.keepers, (L.factionNames && fn[br.keepers]) || br.keepersName) + ' ' + esc(L.bridge.until) + ' ' + esc(when(br.keepersUntil, true)) : esc(L.bridge.none)) + '</p>';
      cards += card('🌉', L.bridge.title, bi);
      // фракции
      var tot = d.factions.total || 0, fi = '';
      d.factions.list.forEach(function (f) {
        var pct = tot ? Math.round(f.active / tot * 100) : 0;
        fi += '<div class="live__line">' + tag(f.id, f.name) + bar(pct, f.id) + '<b>' + f.active + '</b></div>';
      });
      fi += '<p class="live__note">' + esc(L.factions.note.replace('{days}', d.factions.days)) + '</p>';
      cards += card('⚔️', L.factions.title, fi);
      // кампания
      var cp = d.campaign, ci = '';
      cp.factions.forEach(function (f) {
        ci += '<div class="live__line">' + tag(f.id, f.name) + bar(f.score, f.id) + '<b>' + f.score + '%</b></div>';
        if (f.goals.length) ci += '<ul class="live__goals">' + list(f.goals, function (g) { return '<li>' + esc(g.text) + ' <b>' + Math.min(g.value, g.target) + '/' + g.target + '</b></li>'; }) + '</ul>';
      });
      if (!cp.factions.some(function (f) { return f.goals.length; })) ci += '<p class="live__note">' + esc(L.campaign.noGoals) + '</p>';
      ci += '<p class="live__note">' + esc(L.campaign.ends) + ': ' + esc(when(cp.ends, true)) + (cp.champion ? ' · ' + esc(L.campaign.champion) + ': ' + tag(cp.champion, fn[cp.champion]) : '') + '</p>';
      cards += card('🏴', L.campaign.title, ci);
      // рейтинг
      var rt = d.rating, ri = '<p class="live__row">' + esc(L.rating.season) + ' ' + rt.season + (rt.seasonEnds ? ' · ' + esc(L.rating.ends) + ': ' + esc(when(rt.seasonEnds, true)) : '') + '</p>';
      ri += rt.top.length ? '<ol class="live__top">' + list(rt.top, function (p) {
        return '<li><span class="live__name">' + esc(p.name) + '</span>' + (p.faction ? tag(p.faction, fn[p.faction] || '') : '') + '<b>' + p.points + '</b></li>';
      }) + '</ol>' : '<p class="live__note">' + esc(L.rating.empty) + '</p>';
      if (rt.champion) ri += '<p class="live__row">👑 ' + esc(L.rating.champion) + ': <b>' + esc(rt.champion) + '</b></p>';
      cards += card('🏆', L.rating.title, ri);
      // дуэли
      var du = d.duels, di = du.top.length ? '<ol class="live__top">' + list(du.top, function (p) {
        return '<li><span class="live__name">' + esc(p.name) + '</span><small>' + p.wins + ' / ' + p.losses + '</small><b>' + p.elo + '</b></li>';
      }) + '</ol><p class="live__note">' + esc(L.elo || 'Эло') + ' · ' + esc(L.duels.record) + '</p>' : '<p class="live__note">' + esc(L.duels.empty) + '</p>';
      cards += card('🤺', L.duels.title, di);
      // достижения (пакет 226)
      if (d.achievements && L.achievements) {
        var ac = d.achievements, ai = ac.top.length ? '<ol class="live__top">' + list(ac.top, function (p) {
          return '<li><span class="live__name">' + esc(p.name) + '</span>' + (p.faction ? tag(p.faction, fn[p.faction] || '') : '') + '<small>' + p.gold + ' 🥇</small><b>' + p.points + '</b></li>';
        }) + '</ol><p class="live__note">' + esc(L.achievements.note) + '</p>' : '<p class="live__note">' + esc(L.achievements.empty) + '</p>';
        cards += card('🏅', L.achievements.title, ai);
      }
      // мир
      var w = d.world, wi = '<p class="live__row">' + esc(L.world.holiday) + ': ' + (w.holiday ? '<b>' + esc(w.holiday) + '</b>' : esc(L.world.noHoliday)) + '</p>';
      wi += '<p class="live__row">' + esc(L.world.rift) + ': ' + esc((L.rift[w.rift.state] || w.rift.state).replace('{kind}', w.rift.kind || '')) + '</p>';
      wi += '<ul class="live__points">' + list(w.tradePoints, function (t) {
        return '<li><span>' + esc(t.name) + '</span>' + (t.owner ? tag(t.owner, fn[t.owner]) : '<em>' + esc(L.world.free) + '</em>') + '</li>';
      }) + '</ul>';
      cards += card('🗺️', L.world.title, wi);
      // подземелье
      var dn = d.dungeon, DL = L.dungeon;
      if (dn && DL) {
        var dd = '';
        if (!dn.enabled) dd += '<p>' + esc(DL.off) + '</p>';
        else {
          dd += '<p class="live__big' + (dn.state !== 'idle' ? ' live__hot' : '') + '">' + esc(DL.states[dn.state] || dn.state) + '</p>';
          if (dn.state === 'idle') dd += '<p class="live__row">' + esc(DL.next) + ': <b>' + esc(when(dn.next, true)) + '</b></p>';
          if (dn.theme) dd += '<p class="live__row">' + esc(dn.state === 'idle' ? DL.today : DL.boss) + ': <b>' + esc(dn.boss) + '</b> · ' + esc(dn.theme) + '</p>' +
            '<p class="live__row">' + esc(DL.task) + ': ' + esc(dn.task) + '</p>';
          if (dn.wings) dd += '<ul class="live__points">' + list(dn.wings, function (wg) {
            return '<li>' + tag(wg.id, DL.wingNames[wg.id] || wg.id) + '<span>' + esc(wg.text) + '</span></li>';
          }) + '</ul>';
          if (dn.chest) dd += '<p class="live__row">' + esc(DL.chest) + ': ' + tag(dn.chest, fn[dn.chest] || dn.chest) + '</p>';
        }
        cards = card('🏰', DL.title, dd).replace('live__card"', 'live__card live__card--wide"') + cards;
      }
      // осада Британии (пакет 125)
      var sg = d.siege, SL = L.siege;
      if (sg && SL) {
        var sd = '';
        if (!sg.enabled) sd += '<p>' + esc(SL.off) + '</p>';
        else if (sg.running) {
          sd += '<p class="live__big live__hot">' + esc(sg.marshal ? SL.marshal : SL.live) + '</p>';
          sd += '<p class="live__row">' + esc(SL.wave) + ' <b>' + sg.wave + '/' + sg.waves + '</b> · ' + esc(SL.army) + ': <b>' + sg.army + '</b></p>';
          sd += '<p class="live__row">' + esc(SL.heart) + ': <b>' + sg.heart + '%</b> · ' + esc(SL.barricades) + ': <b>' + sg.barricades + '/4</b></p>';
        } else {
          sd += '<p class="live__row">' + esc(sg.text) + '</p>';
          if (sg.last) sd += '<p class="live__row">' + esc(SL.last) + ': ' + esc(sg.last) + '</p>';
        }
        if (sg.defenders) sd += '<p class="live__row">' + esc(SL.defenders) + ': ' + tag(sg.defenders, fn[sg.defenders] || sg.defenders) + '</p>';
        cards = (sg.running ? card('🛡️', SL.title, sd).replace('live__card"', 'live__card live__card--wide"') + cards : cards + card('🛡️', SL.title, sd));
      }
      h += '<div class="grid grid--3 live__cards">' + cards + '</div>';
      body.innerHTML = h;
      fame(d, fn);
    }
    // зал славы (пакет 157)
    function fame(d, fn) {
      var fb = document.getElementById('fame-body'), F = c.fame, m = d.fame;
      if (!fb || !F || !m) return;
      function day(iso) { var p = String(iso || '').split('-'); return p.length === 3 ? p[2] + '.' + p[1] : (p.length === 2 ? p[1] + '.' + p[0] : esc(iso)); }
      function fx(id) { return id ? tag(id, fn[id] || id) : ''; }
      var out = '';
      // сезоны
      var si = m.seasons.length ? list(m.seasons, function (s) {
        return '<p class="live__row">' + esc(F.seasons.season) + ' <b>' + s.season + '</b></p><ol class="live__top">' + list(s.top, function (p) {
          return '<li><span class="live__name">' + (p === s.top[0] ? '👑 ' : '') + esc(p.name) + '</span>' + fx(p.faction) + '<b>' + p.points + '</b></li>';
        }) + '</ol>';
      }) : '<p class="live__note">' + esc(F.seasons.empty) + '</p>';
      out += card('👑', F.seasons.title, si);
      // мост
      var b = m.bridge, bi = '';
      if (b.total) {
        var mx = Math.max(1, b.wins.order, b.wins.chaos, b.wins.outcast);
        bi += '<p class="live__note">' + esc(F.bridge.wins) + '</p>';
        ['order', 'chaos', 'outcast'].forEach(function (id) { bi += '<div class="live__line">' + fx(id) + bar(b.wins[id] / mx * 100, id) + '<b>' + b.wins[id] + '</b></div>'; });
        if (b.wins.draw) bi += '<p class="live__note">' + esc(F.bridge.draw) + ': ' + b.wins.draw + '</p>';
        bi += '<p class="live__row">' + esc(F.bridge.last) + '</p><ul class="live__points">' + list(b.last, function (x) {
          return '<li><span>' + day(x.date) + ' · ' + x.order + ':' + x.chaos + (x.loot ? ' · ' + esc(F.bridge.loot) + ' ' + x.loot : '') + (x.hero ? ' <small>' + esc(F.bridge.hero) + ': ' + esc(x.hero) + '</small>' : '') + '</span>' +
            (x.winner ? fx(x.winner) : '<em>' + esc(F.bridge.draw) + '</em>') + '</li>';
        }) + '</ul>';
      } else bi += '<p class="live__note">' + esc(F.bridge.empty) + '</p>';
      out += card('🌉', F.bridge.title, bi);
      // недели кампании
      var wi = m.weeks.length ? '<ul class="live__points">' + list(m.weeks, function (w) {
        return '<li><span>' + esc(F.weeks.week) + ' ' + day(w.week) + ' <small>' + w.order + '% · ' + w.chaos + '% · ' + w.outcast + '%</small></span>' +
          (w.winner ? fx(w.winner) : '<em>' + esc(F.weeks.none) + '</em>') + '</li>';
      }) + '</ul>' : '<p class="live__note">' + esc(F.weeks.empty) + '</p>';
      out += card('🏴', F.weeks.title, wi);
      // осады
      var sg = m.sieges, gi = '';
      if (sg.total) {
        gi += '<p class="live__row">' + esc(F.sieges.total) + ': <b>' + sg.total + '</b> · ' + esc(F.sieges.wonCount) + ': <b>' + sg.won + '</b></p>';
        gi += '<ul class="live__points">' + list(sg.last, function (x) {
          return '<li><span>' + day(x.date) + ' · ' + esc(x.victory ? F.sieges.won : F.sieges.lost) + ' <small>' + x.minutes + ' ' + esc(F.sieges.min) + ', ' + x.kills + ' ' + esc(F.sieges.kills) + '</small></span>' + fx(x.defenders) + '</li>';
        }) + '</ul>';
      } else gi += '<p class="live__note">' + esc(F.sieges.empty) + '</p>';
      out += card('🛡️', F.sieges.title, gi);
      // дуэлянты
      var di = m.duels.length ? '<ul class="live__points">' + list(m.duels, function (x) {
        return '<li><span>' + day(x.month) + ' · <b>' + esc(x.name) + '</b></span><small>' + esc(c.live.elo || 'Эло') + ' ' + x.elo + '</small></li>';
      }) + '</ul>' : '<p class="live__note">' + esc(F.duels.empty) + '</p>';
      out += card('🤺', F.duels.title, di);
      fb.innerHTML = '<div class="grid grid--3 live__cards">' + out + '</div>' + (m.since ? '<p class="live__note fame__since">' + esc(F.since) + ' ' + day(m.since) + '.' + m.since.slice(0, 4) + '</p>' : '');
      fb.closest('section').hidden = false;
    }
    function load() {
      var x = new XMLHttpRequest();
      x.open('GET', L.url + '?t=' + Math.floor(Date.now() / 300000));
      x.timeout = 15000;
      x.onload = function () {
        try { if (x.status !== 200) throw 0; render(JSON.parse(x.responseText)); }
        catch (e) { body.innerHTML = '<p class="live__msg">' + esc(L.failed) + '</p>'; }
      };
      x.onerror = x.ontimeout = function () { body.innerHTML = '<p class="live__msg">' + esc(L.failed) + '</p>'; };
      x.send();
    }
    load();
    setInterval(load, 5 * 60000);
  })();

  /* ---------- видео с YouTube: обложка, плеер только после нажатия ---------- */
  (function () {
    var V = c.videos, box = document.getElementById('videos-body'), bv = document.getElementById('bridge-video');
    if (!V || !box) return;
    var sec = box.closest('section');
    function card(v, big) {
      return '<button type="button" class="vid' + (v.short ? ' vid--short' : '') + (big ? ' vid--big' : '') + '" data-id="' + esc(v.id) + '" data-short="' + (v.short ? 1 : 0) + '">' +
        '<span class="vid__img"><img loading="lazy" alt="" src="https://i.ytimg.com/vi/' + esc(v.id) + '/hqdefault.jpg"><i aria-hidden="true"></i></span>' +
        '<span class="vid__kind">' + esc(V.kinds[v.kind] || '') + '</span>' +
        '<span class="vid__title">' + esc(v.title) + '</span></button>';
    }
    function player(id, short, title) {
      var f = document.createElement('iframe');
      f.src = 'https://www.youtube.com/embed/' + id + '?autoplay=1&rel=0&playsinline=1';
      f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      f.allowFullscreen = true;
      f.title = title;
      var w = document.createElement('div');
      w.className = 'vid__frame' + (short ? ' vid__frame--short' : '');
      w.appendChild(f);
      var box = document.createElement('div');
      box.appendChild(w);
      var p = document.createElement('p');
      p.className = 'vid__yt';
      p.innerHTML = '<a href="https://www.youtube.com/' + (short ? 'shorts/' : 'watch?v=') + id + '" target="_blank" rel="noopener" data-goatcounter-click="youtube">' + esc(V.openYt) + '</a>';
      box.appendChild(p);
      return box;
    }
    // вертикальный шортс открывается поверх страницы, чтобы не растягивать сетку; обычный ролик играет прямо в карточке
    function modal(content) {
      var m = document.createElement('div');
      m.className = 'vmodal';
      m.setAttribute('role', 'dialog');
      m.setAttribute('aria-modal', 'true');
      var close = document.createElement('button');
      close.type = 'button';
      close.className = 'vmodal__close';
      close.setAttribute('aria-label', V.close);
      close.textContent = '×';
      var inner = document.createElement('div');
      inner.className = 'vmodal__in';
      inner.appendChild(content);
      m.appendChild(close);
      m.appendChild(inner);
      function shut() { m.remove(); document.documentElement.classList.remove('is-modal'); document.removeEventListener('keydown', key); }
      function key(e) { if (e.key === 'Escape') shut(); }
      close.addEventListener('click', shut);
      m.addEventListener('click', function (e) { if (e.target === m) shut(); });
      document.addEventListener('keydown', key);
      document.body.appendChild(m);
      document.documentElement.classList.add('is-modal');
      close.focus();
    }
    function wire(root) {
      Array.prototype.forEach.call(root.querySelectorAll('.vid'), function (b) {
        b.addEventListener('click', function () {
          var id = encodeURIComponent(b.getAttribute('data-id')), short = b.getAttribute('data-short') === '1';
          var title = b.querySelector('.vid__title').textContent;
          if (short) modal(player(id, true, title));
          else b.parentNode.replaceChild(player(id, false, title), b);
        });
      });
    }
    var x = new XMLHttpRequest();
    x.open('GET', V.url + '?t=' + Math.floor(Date.now() / 600000));
    x.timeout = 15000;
    x.onload = function () {
      var d;
      try { if (x.status !== 200) throw 0; d = JSON.parse(x.responseText); } catch (e) { return; }
      var all = d.videos || [];
      if (!all.length) return;
      box.innerHTML = '<div class="grid grid--3 vids">' + list(all.slice(0, V.shown), function (v) { return card(v); }) + '</div>' +
        '<p class="vids__more"><a class="btn btn--ghost btn--sm" ' + linkAttrs(d.channel || c.links.youtube) + '>' + esc(V.all) + '</a></p>';
      if (sec) sec.hidden = false;
      wire(box);
      var bridge = all.filter(function (v) { return v.kind === 'bridge'; })[0];
      if (bv && bridge) {
        bv.innerHTML = '<h3>' + esc(V.bridgeTitle) + '</h3>' + card(bridge, true);
        bv.hidden = false;
        wire(bv);
      }
    };
    x.send();
  })();

  /* ---------- обновления сервера ---------- */
  (function () {
    var U = c.updates, box = document.getElementById('updates-body');
    if (!U || !box) return;
    // **жирный** и строки "- " из новостей игры (Discord-разметка)
    function md(t) {
      var out = '', ul = false;
      String(t || '').split('\n').forEach(function (line) {
        var l = line.trim(), item = /^[-•]\s+/.test(l);
        var html = esc(item ? l.replace(/^[-•]\s+/, '') : l).replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>');
        if (item) { if (!ul) { out += '<ul class="bullets">'; ul = true; } out += '<li>' + html + '</li>'; return; }
        if (ul) { out += '</ul>'; ul = false; }
        if (l) out += '<p>' + html + '</p>';
      });
      return out + (ul ? '</ul>' : '');
    }
    function render(d) {
      var e = (d.entries || []).slice().reverse();
      if (!e.length) { box.innerHTML = '<p class="live__msg">' + esc(U.failed) + '</p>'; return; }
      var h = '<div class="accordion updates">' + list(e, function (u, i) {
        return '<details class="slab' + (i >= U.shown ? ' is-extra' : '') + '"' + (i === 0 ? ' open' : '') + '><summary><span class="acc__n">' + esc(u.id) + '</span>' +
          esc(u.title || U.label + ' ' + u.id) + '</summary><div class="updates__text">' + md(u.text) + '</div></details>';
      }) + '</div>';
      if (e.length > U.shown) h += '<p class="updates__more"><button class="btn btn--ghost btn--sm" type="button" id="updates-more">' + esc(U.more) + ' (' + e.length + ')</button></p>';
      box.innerHTML = h;
      var btn = document.getElementById('updates-more');
      if (btn) btn.addEventListener('click', function () {
        var open = box.classList.toggle('is-all');
        btn.textContent = open ? U.less : U.more + ' (' + e.length + ')';
      });
    }
    var x = new XMLHttpRequest();
    x.open('GET', U.url + '?t=' + Math.floor(Date.now() / 300000));
    x.timeout = 15000;
    x.onload = function () {
      try { if (x.status !== 200) throw 0; render(JSON.parse(x.responseText)); }
      catch (err) { box.innerHTML = '<p class="live__msg">' + esc(U.failed) + '</p>'; }
    };
    x.onerror = x.ontimeout = function () { box.innerHTML = '<p class="live__msg">' + esc(U.failed) + '</p>'; };
    x.send();
  })();

  /* ---------- время в часовом поясе сервера ---------- */
  var TZ = b.timeZone, dtf;
  function makeDtf(tz) {
    return new Intl.DateTimeFormat('en-US', {
      timeZone: tz, hourCycle: 'h23',
      year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric'
    });
  }
  try { dtf = makeDtf(TZ); }
  catch (e) { try { dtf = makeDtf('Europe/Kiev'); } catch (e2) { dtf = null; } } // старые браузеры
  // Дата и время «на стене» в поясе сервера
  function zoned(ms) {
    var o = {};
    if (!dtf) { // запасной вариант: UTC+2
      var d = new Date(ms + 2 * 3600e3);
      return { year: d.getUTCFullYear(), month: d.getUTCMonth() + 1, day: d.getUTCDate(), hour: d.getUTCHours(), minute: d.getUTCMinutes(), second: d.getUTCSeconds() };
    }
    dtf.formatToParts(new Date(ms)).forEach(function (p) { if (p.type !== 'literal') o[p.type] = parseInt(p.value, 10); });
    o.hour = o.hour % 24;
    return o;
  }
  function offset(ms) { // смещение пояса сервера от UTC в мс
    var p = zoned(ms);
    return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second) - Math.floor(ms / 1000) * 1000;
  }
  function zonedToUtc(y, m, d, hh, mm) { // момент UTC для времени «на стене» сервера
    var guess = Date.UTC(y, m - 1, d, hh, mm);
    return guess - offset(guess - offset(guess));
  }
  function pad(n) { return (n < 10 ? '0' : '') + n; }

  /* ---------- таймер Битвы за мост ---------- */
  var timer = document.getElementById('timer');
  var tLabel = document.getElementById('timer-label');
  var tLocal = document.getElementById('timer-local');
  var tNote = tLocal && tLocal.parentNode;
  var tCells = [0, 1, 2].map(function (i) { return document.getElementById('t' + i); });
  var serverTime = document.getElementById('server-time');
  var localShown = false;

  // Осада Британии (из stats.json): в её день битвы за мост нет, таймер показывает осаду
  var SIEGE = null;
  function dayKey(y, m, d) { var t = new Date(Date.UTC(y, m - 1, d)); return t.getUTCFullYear() + '-' + pad(t.getUTCMonth() + 1) + '-' + pad(t.getUTCDate()); }
  function show(left, live, label, note) {
    var dash = left == null;
    tCells[0].textContent = dash ? '--' : pad(Math.floor(left / 3600));
    tCells[1].textContent = dash ? '--' : pad(Math.floor(left % 3600 / 60));
    tCells[2].textContent = dash ? '--' : pad(left % 60);
    timer.classList.toggle('is-live', live);
    tLabel.textContent = label;
    if (tNote.firstChild) tNote.firstChild.nodeValue = note;
    if (note !== b.schedule) { tLocal.textContent = ''; localShown = false; }
  }
  function tick() {
    var now = Date.now();
    if (!timer) { var q = zoned(now); if (serverTime) serverTime.textContent = pad(q.hour) + ':' + pad(q.minute); return; }
    var p = zoned(now);
    serverTime.textContent = pad(p.hour) + ':' + pad(p.minute);
    var sg = SIEGE && SIEGE.enabled ? SIEGE : null;
    var today = dayKey(p.year, p.month, p.day);

    // осада идёт или сегодня её день
    if (sg && sg.running) { show(null, true, b.siegeLive, b.siegeNote); tLocal.textContent = ''; return; }
    if (sg && sg.day === today && !sg.done) {
      var at = sg.at ? new Date(sg.at).getTime() : NaN, from = new Date(sg.from).getTime(), to = new Date(sg.to).getTime();
      if (!isNaN(at) && now < at) { show(Math.ceil((at - now) / 1000), false, b.siegeNext, b.siegeNote); return; }
      if (now < from) { show(Math.ceil((from - now) / 1000), false, b.siegeWindow, b.siegeNote); return; }
      if (now < to + 3600e3) { show(null, false, b.siegeToday, b.siegeNote); return; }
    }

    // битва за мост: сегодня или ближайший день без осады
    var start = zonedToUtc(p.year, p.month, p.day, b.hour, b.minute), dayOff = 0;
    var end = start + b.durationMin * 60e3;
    var live = now >= start && now < end && !(sg && sg.day === today);
    var target = live ? end : start;
    if (!live) {
      while (dayOff < 8) {
        var t = new Date(Date.UTC(p.year, p.month - 1, p.day + dayOff));
        var k = dayKey(t.getUTCFullYear(), t.getUTCMonth() + 1, t.getUTCDate());
        target = zonedToUtc(t.getUTCFullYear(), t.getUTCMonth() + 1, t.getUTCDate(), b.hour, b.minute);
        if (target > now && !(sg && sg.day === k)) break;
        dayOff++;
      }
    }
    var left = Math.max(0, Math.ceil((target - now) / 1000));
    show(left, live, live ? b.labelLive + ' ' + b.labelLiveSub + ':' : b.labelNext, b.schedule);

    if (!localShown) { // показать время битвы по часам посетителя, если оно отличается
      localShown = true;
      var d = new Date(live ? start : target);
      if (d.getHours() !== b.hour || d.getMinutes() !== b.minute) {
        tLocal.textContent = ' · ' + b.localPrefix + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes());
      }
    }
  }
  tick();
  setInterval(tick, 1000);

  /* ---------- ближайший праздник ---------- */
  function easter(year, kind) { // [месяц, день] по григорианскому календарю
    if (kind === 'western') {
      var a = year % 19, b1 = Math.floor(year / 100), c1 = year % 100, d = Math.floor(b1 / 4), e = b1 % 4,
        f1 = Math.floor((b1 + 8) / 25), g = Math.floor((b1 - f1 + 1) / 3), h1 = (19 * a + b1 - d - g + 15) % 30,
        i = Math.floor(c1 / 4), k1 = c1 % 4, l = (32 + 2 * e + 2 * i - h1 - k1) % 7,
        m = Math.floor((a + 11 * h1 + 22 * l) / 451), mo = Math.floor((h1 + l - 7 * m + 114) / 31),
        da = (h1 + l - 7 * m + 114) % 31 + 1;
      return [mo, da];
    }
    var a2 = year % 4, b2 = year % 7, c2 = year % 19, d2 = (19 * c2 + 15) % 30, e2 = (2 * a2 + 4 * b2 - d2 + 34) % 7;
    var jm = Math.floor((d2 + e2 + 114) / 31), jd = (d2 + e2 + 114) % 31 + 1;
    var dt = new Date(Date.UTC(year, jm - 1, jd + 13)); // юлианский → григорианский (1900–2099)
    return [dt.getUTCMonth() + 1, dt.getUTCDate()];
  }
  (function () {
    var p = zoned(Date.now());
    var today = Date.UTC(p.year, p.month - 1, p.day);
    var best = null;
    hol.items.forEach(function (it, i) {
      for (var y = p.year - 1; y <= p.year + 1; y++) {
        var st = it.easter ? easter(y, it.easter) : it.start;
        if (!st) return;
        var en = it.end || st;
        var sMs = Date.UTC(y, st[0] - 1, st[1]);
        var eMs = it.easterDays ? sMs + (it.easterDays - 1) * 864e5
                                : Date.UTC(en[0] < st[0] ? y + 1 : y, en[0] - 1, en[1]);
        if (eMs >= today) {
          if (!best || sMs < best.s) best = { i: i, s: sMs, now: sMs <= today };
          return;
        }
      }
    });
    if (!best) return;
    var cal = document.getElementById('calendar');
    if (!cal) return;
    var el = cal.querySelector('[data-i="' + best.i + '"]');
    el.classList.add('is-next');
    el.querySelector('.holiday__badge').textContent = best.now ? hol.badgeNow : hol.badgeNext;
    // прокрутить ленту к ближайшему празднику (только саму ленту, не страницу)
    cal.scrollLeft = Math.max(0, el.offsetLeft - cal.offsetLeft - (cal.clientWidth - el.offsetWidth) / 2);
  })();
})();
