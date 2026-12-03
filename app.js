'use strict';

const content = window.PLAN_DE_VOL;
const modules = content.modules;
const nf = new Intl.NumberFormat('fr-FR');
const storageKey = 'plan-de-vol:' + content.version;
const rewards = { answer: 10, module: 100, exam: 50 };
const levels = [
  { name: 'Débutant', min: 0, icon: 'plane' },
  { name: 'Intermédiaire', min: 250, icon: 'compass' },
  { name: 'Expert', min: 750, icon: 'gauge' },
  { name: 'Maître', min: 1500, icon: 'trophy' }
];
const paths = {
  plane: '<path d="M17 21v-8l-5-3V4a2 2 0 0 0-4 0v6l-5 3v8l7-3 7 3Zm-7-3v-3" transform="translate(2 0) rotate(40 10 12)"/>',
  brand: '<path d="m22 2-7 20-4-9-9-4 20-7ZM22 2 11 13"/>',
  home: '<path d="m3 10 9-7 9 7v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 21v-7h6v7"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  clipboard: '<rect x="5" y="5" width="14" height="16" rx="2"/><rect x="9" y="2" width="6" height="5" rx="1"/><path d="m9 14 2 2 4-4"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  book: '<path d="M4 19V5a2 2 0 0 1 2-2h13v18H6a2 2 0 0 1 0-4h13M8 7h7M8 11h5"/>',
  wind: '<path d="M3 8h12a2 2 0 1 0-2-2M2 12h18a2 2 0 1 1-2 2M4 16h8a2 2 0 1 1-2 2"/>',
  cloud: '<path d="M5 19h13a4 4 0 1 0-1-8 6 6 0 0 0-11-2 5 5 0 0 0-1 10z"/>',
  compass: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5 5-2Z"/>',
  gauge: '<path d="M4.9 19a10 10 0 1 1 14.2 0M12 13l4-4M8 19h8"/><circle cx="12" cy="13" r="1"/>',
  heart: '<path d="M20.8 8a5 5 0 0 0-8.8-3.2A5 5 0 0 0 3.2 8c0 4.1 8.8 10 8.8 10s8.8-5.9 8.8-10Z"/><path d="M6 11h3l2-3 2 5 2-2h3"/>',
  checklist: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="m8 8 1 1 2-2m-3 7 1 1 2-2m3-5h2m-2 6h2"/>',
  radio: '<rect x="3" y="8" width="18" height="12" rx="2"/><path d="m4 8 15-5m-6 9h5m-5 4h5"/><circle cx="8" cy="14" r="2"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5"/>',
  bolt: '<path d="m13 2-9 12h7l-1 8 10-12h-7l1-8Z"/>',
  trophy: '<path d="M7 4h10v7a5 5 0 0 1-10 0V4Zm0 2H4v2a4 4 0 0 0 3 4m10-6h3v2a4 4 0 0 1-3 4m-5 4v4m-4 0h8"/>',
  lock: '<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 1 1 8 0v3m-4 4v3"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  x: '<path d="m6 6 12 12M18 6 6 18"/>',
  play: '<path d="m8 5 12 7-12 7V5Z"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8v.01"/>'
};

const $ = (selector) => document.querySelector(selector);
const html = (value) => String(value).replace(/[&<>"']/g, character => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[character]));
const icon = (name, size = 20) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24"
  fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"
  stroke-linejoin="round" aria-hidden="true">${paths[name] || paths.book}</svg>`;
const format = (value) => nf.format(value);
const link = (label, route, style = 'primary', symbol = '') =>
  `<a class="btn button ${style}" href="#${route}">${symbol ? icon(symbol) : ''}${label}</a>`;
const button = (label, action, style = 'primary', symbol = '') =>
  `<button class="btn button ${style}" type="button" data-action="${action}">${symbol ? icon(symbol) : ''}${label}</button>`;
const meter = (value, label, maximum = 100) =>
  `<progress value="${value}" max="${maximum}" aria-label="${label}"></progress>`;
const questionKey = (module, question) => module.id + ':' + question.id;
const moduleMap = new Map(modules.map((module) => [module.id, module]));
const bank = new Map(modules.flatMap((module) => module.questions.map((question) =>
  [questionKey(module, question), { ...question, module }])));

function emptyState() {
  return { xp: 0, modules: {}, attempts: {}, exams: [], lastModule: null };
}

let storageAvailable = true;
function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (saved && Number.isFinite(saved.xp) && saved.modules && saved.attempts && Array.isArray(saved.exams)) {
      return { ...emptyState(), ...saved };
    }
  } catch {
    storageAvailable = false;
  }
  return emptyState();
}
const state = loadState();

function save() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(state));
    storageAvailable = true;
  } catch {
    storageAvailable = false;
  }
}

const progressOf = (module) => state.modules[module.id] || { read: [], correct: [], quizDone: false, complete: false };
const completed = () => modules.filter(module => progressOf(module).complete).length;
const levelIndex = () => levels.reduce((current, level, index) => state.xp >= level.min ? index : current, 0);
const nextModule = () => modules.find(module => !progressOf(module).complete);
const resumeModule = () => {
  const last = moduleMap.get(state.lastModule);
  return last && !progressOf(last).complete ? last : nextModule();
};
/* La lecture représente 60 % du module, et la remise du quiz les 40 % restants. */
const percent = (module) => {
  const { read, quizDone } = progressOf(module);
  return Math.round(read.length / module.sections.length * 60 + (quizDone ? 40 : 0));
};
const totalPercent = () => Math.round(modules.reduce((sum, module) => sum + percent(module), 0) / modules.length);
const moduleRoute = (module) => 'module/' + module.id;
const resumeRoute = (module) => state.attempts[module.id] && !state.attempts[module.id].result
  ? 'quiz/' + module.id : moduleRoute(module);
const navigation = [
  ['modules', 'Bibliothèque', 'book'],
  ['simulations', 'Examens blancs', 'clipboard'],
  ['profil', 'Progression', 'user']
];

function renderChrome(active) {
  const index = levelIndex();
  $('#sidebar').innerHTML = `
    <a class="brand" href="#accueil"><span class="brand-icon">${icon('brand', 23)}</span><span>Plan de vol<small>PILOTE PRIVÉ · PPL(A)</small></span></a>
    <nav class="navigation" aria-label="Navigation principale">
      <p class="nav-label">ESPACE MEMBRE</p>
      ${navigation.map(([id, title, glyph]) => `<a href="#${id}" class="${id === active ? 'current' : ''}" ${id === active ? 'aria-current="page"' : ''}>${icon(glyph)}<span>${title}</span></a>`).join('')}
    </nav>
    <div class="sidebar-foot">
      <div class="side-progress">
        <div class="side-progress-title">${icon('gauge', 17)} <strong>Votre progression</strong><span>${totalPercent()} %</span></div>
        ${meter(totalPercent(), 'Progression générale')}
        <small>${completed()} / ${modules.length} modules terminés</small>
      </div>
      <p>${icon('lock', 15)} ${storageAvailable ? 'Progression enregistrée sur cet appareil' : 'Enregistrement local indisponible'}</p>
    </div>`;
  $('#topbar').innerHTML = `
    <span class="breadcrumb">Mon espace <span aria-hidden="true">/</span> <strong>${navigation.find(entry => entry[0] === active)[1]}</strong></span>
    <a class="mobile-brand" href="#accueil"><span class="brand-icon">${icon('brand', 20)}</span> Plan de vol</a>
    <div class="top-stats">
      <a href="#profil" class="xp-pill">${icon('bolt', 16)} <strong>${format(state.xp)} XP</strong></a>
      <a href="#profil" class="level-mark" aria-label="Profil, niveau ${levels[index].name}"><span>${levels[index].name}</span><i>${icon('user', 17)}</i></a>
    </div>`;
}

function headline(kicker, title, description) {
  return `<header class="page-heading"><p class="eyebrow">${kicker}</p><h1>${title}</h1><p>${description}</p></header>`;
}

function stats() {
  return `<section class="stat-grid" aria-label="Votre progression">
    ${stat('grid', `${completed()}<small> / ${modules.length}</small>`, 'Modules terminés', 'mint')}
    ${stat('gauge', `${totalPercent()}<small> %</small>`, 'Progression globale', 'blue')}
    ${stat('bolt', `${format(state.xp)}<small> XP</small>`, 'Points accumulés', 'amber')}
  </section>`;
}
function stat(glyph, value, label, color) {
  return `<div class="stat-card"><span class="tile-icon ${color}">${icon(glyph, 23)}</span><div><strong>${value}</strong><span>${label}</span></div></div>`;
}

const pad = value => String(value).padStart(2, '0');
const pdfPath = module => './fiches/module-' + pad(module.pdf) + '.pdf';
const pageImage = (module, section) => './fiches/' + pad(module.pdf) + '-' + pad(section.page) + '.webp';
const shelfColors = ['lagon','orange','violet','azur','menthe','rose','bleu','sable','prune','nuit'];
function statusOf(module) {
  if (progressOf(module).complete) return 'Terminé';
  if (percent(module) || state.attempts[module.id] || state.lastModule === module.id) return 'En cours';
  return 'À lire';
}
function moduleCard(module) {
  const i = modules.indexOf(module);
  const status = statusOf(module);
  return `<article class="card shelf-card ${shelfColors[i]}">
    <a class="shelf-link" href="#${resumeRoute(module)}" aria-label="Ouvrir le module ${i+1} : ${html(module.title)}">
      <div class="book-jacket"><span class="book-index">M<span>/</span>${pad(i+1)}</span>
        <img loading="lazy" alt="" src="${pageImage(module,module.sections[0])}"><span class="jacket-theme">${html(module.theme)}</span></div>
      <div class="card-body"><small>${module.sections.length} fiches · Quiz de ${module.questions.length} questions</small>
        <h3>${html(module.title)}</h3><div class="shelf-status"><span>${status}</span><span>${percent(module)} %</span></div>${meter(percent(module),'Progression du module '+(i+1))}</div>
    </a></article>`;
}

let shelfFilter = 'Tout';
let shelfQuery = '';
function shelfCards() {
  const normalize = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
  const q = normalize(shelfQuery.trim());
  return modules.filter(m => (shelfFilter === 'Tout' || statusOf(m) === shelfFilter)
    && normalize([m.title,m.theme,...m.sections.map(s=>s.title)].join(' ')).includes(q)).map(moduleCard).join('')
    || '<p class="empty-shelf">Aucun module ne correspond à votre recherche.</p>';
}
function dashboard() {
  const bonus = modules.find(m=>m.bonus);
  return `<div class="page library">
    <header class="library-head"><div><p class="eyebrow">ESPACE MEMBRE · PPL(A)</p><h1>Ma bibliothèque</h1></div><a class="resume-link" href="#${resumeRoute(resumeModule() || modules[0])}">${icon('book',18)} ${state.lastModule ? 'Reprendre ma lecture' : 'Commencer le parcours'}</a></header>
    <section class="weather-feature"><div><span class="feature-label">BONUS MÉTÉO</span><h2>Décrypter les<br>METAR &amp; TAF</h2><p>10 fiches illustrées pour lire les bulletins et comparer observations et prévisions.</p>
      ${link('Ouvrir le bonus',moduleRoute(bonus),'feature-button','book')}</div>
      <div class="feature-art" aria-hidden="true"><img src="${pageImage(bonus,bonus.sections[2])}" alt=""><img src="${pageImage(bonus,bonus.sections[0])}" alt=""></div></section>
    <div class="collection-head"><h2>Les 10 modules</h2><label class="search-box"><span class="visually-hidden">Rechercher un thème ou une fiche</span><input type="search" class="form-control" id="shelf-search" placeholder="Rechercher une fiche…" value="${html(shelfQuery)}"></label></div>
    <div class="nav nav-pills shelf-filters" aria-label="Filtrer les modules">${['Tout','À lire','En cours','Terminé'].map(s=>`<button type="button" class="nav-link ${s===shelfFilter?'active':''}" aria-pressed="${s===shelfFilter}" data-filter="${s}">${s==='Tout'?'Tous':s==='Terminé'?'Terminés':s}</button>`).join('')}</div>
    <div id="shelf" class="bookshelf" aria-live="polite">${shelfCards()}</div></div>`;
}
function home() { return dashboard(); }

function lesson(module, index) {
  const current = module.sections[index];
  const attempt = state.attempts[module.id];
  const read = progressOf(module).read.includes(index);
  const total = module.sections.length;
  const url = pdfPath(module);
  const route = moduleRoute(module);
  return `<div class="page reader">
    ${link('Ma bibliothèque','modules','text-button','grid')}
    <header class="reader-head"><p class="eyebrow">${module.bonus?'BONUS MÉTÉO':'MODULE '+pad(modules.indexOf(module)+1)} · ${total} FICHES</p><h1>${html(module.title)}</h1></header>
    <div class="reader-layout">
      <aside class="reader-tools card"><h2>Dans ce module</h2>
        <label for="fiche-picker">Choisir une fiche</label>
        <select class="form-select" id="fiche-picker">${module.sections.map((s,i)=>`<option value="${i}" ${i===index?'selected':''}>${progressOf(module).read.includes(i)?'✓ ':''}Fiche ${s.number} · ${html(s.title)}</option>`).join('')}</select>
        <p class="reader-progress">${progressOf(module).read.length} / ${total} fiches lues</p>${meter(percent(module),'Progression du module')}
        <a class="btn btn-outline-primary" href="${url}#page=${current.page}" target="_blank" rel="noopener">Ouvrir le PDF original</a>
        <a class="btn btn-primary" href="#quiz/${module.id}">${attempt?.result?'Voir ma correction':attempt?'Reprendre le quiz':'Faire le quiz'} · ${module.questions.length} questions</a>
      </aside>
      <section class="sheet-stage"><div class="sheet-heading"><p class="eyebrow">FICHE ${current.number} · PDF ${pad(module.pdf)}, PAGE ${current.page}</p><h2>${html(current.title)}</h2></div>
        <a class="sheet-image" href="${pageImage(module,current)}" target="_blank" rel="noopener" aria-label="Agrandir la fiche ${current.number}"><img src="${pageImage(module,current)}" alt="Fiche illustrée ${current.number} — ${html(current.title)}"></a>
        <div class="reader-bottom">${index>0?link('Précédente',route+'/'+(index-1),'outline'):''}
          ${read?(index+1<total?link('Suivante',route+'/'+(index+1)) : link('Faire le quiz','quiz/'+module.id)) :button(index+1<total?'Marquer comme lue et continuer':'Marquer comme lue','read','primary','check')}
          ${read?'<span class="status done">Fiche lue</span>':''}</div>
      </section></div></div>`;
}
document.addEventListener('input',event=>{
  if(event.target.id !== 'shelf-search') return;
  shelfQuery=event.target.value;
  $('#shelf').innerHTML=shelfCards();
});
document.addEventListener('click',event=>{
  const item=event.target.closest('[data-filter]');
  if(!item) return;
  shelfFilter=item.dataset.filter;
  document.querySelectorAll('[data-filter]').forEach(el=>{
    el.classList.toggle('active',el===item);
    el.setAttribute('aria-pressed',String(el===item));
  });
  $('#shelf').innerHTML=shelfCards();
});
document.addEventListener('change',event=>{
  if(event.target.id==='fiche-picker') location.hash=moduleRoute(view.module)+'/'+event.target.value;
});

function exams() {
  const existing = state.attempts.exam;
  const generalCount = modules.reduce((sum, module) => sum + Math.min(2, module.questions.length), 0);
  return `<div class="page">${headline('ENTRAÎNEMENT', 'Simulations', 'Entraînez-vous sur l’ensemble du parcours ou choisissez les thèmes à travailler.')}
    ${existing ? `<div class="resume-banner">${icon(existing.result ? 'check' : 'clock', 23)}<div><strong>${existing.result ? 'Dernière simulation terminée' : 'Simulation en cours'}</strong><p>${existing.result ? `${existing.result.correct} / ${existing.keys.length} bonnes réponses` : `${existing.index} / ${existing.keys.length} réponses enregistrées`}</p></div>
      ${link(existing.result ? 'Voir le résultat' : 'Reprendre', 'session', 'outline')}</div>` : ''}
    ${existing && !existing.result ? `<p class="demo-note">${icon('info', 18)} Un nouvel entraînement remplace la simulation en cours.</p>` : ''}
    <div class="exam-grid">
      <section class="panel exam-panel"><span class="tile-icon mint">${icon('clipboard', 25)}</span><h2>Simulation générale</h2>
        <p>Travaillez les ${modules.length} modules avec un tirage de ${generalCount} questions, deux par module.</p>
        <div class="exam-details"><span>${icon('grid', 17)} ${modules.length} modules</span><span>${icon('clipboard', 17)} ${generalCount} questions</span></div>
        ${button('Lancer la simulation générale', 'general', 'primary', 'play')}
      </section>
      <section class="panel exam-panel"><span class="tile-icon blue">${icon('checklist', 25)}</span><h2>Simulation personnalisée</h2>
        <p>Choisissez les modules et le nombre de questions à tirer.</p>
        <form id="custom-exam" novalidate>
          <fieldset><legend>Modules à inclure</legend><div class="module-checks">${modules.map((module, index) => `
            <label><input type="checkbox" name="modules" value="${html(module.id)}" checked><span>${String(index + 1).padStart(2, '0')}. ${html(module.title)}</span></label>`).join('')}</div></fieldset>
          <label class="count-label" for="question-count">Nombre de questions</label>
          <div class="count-row"><input type="number" id="question-count" name="count" value="10" min="1" max="${bank.size}" inputmode="numeric" required>
            <span id="question-limit" aria-live="polite">${bank.size} questions disponibles</span></div>
          <p id="form-error" class="form-error" role="status"></p>
          <div class="actions"><button id="start-custom" class="button primary" type="submit">${icon('play')} Lancer la simulation personnalisée</button></div>
        </form>
      </section>
    </div>
  </div>`;
}

function updateExamLimit(form) {
  const quantity = new FormData(form).getAll('modules')
    .reduce((sum, id) => sum + moduleMap.get(id).questions.length, 0);
  const count = $('#question-count');
  count.max = quantity;
  count.disabled = quantity === 0;
  $('#start-custom').disabled = quantity === 0;
  if (quantity && Number(count.value) > quantity) count.value = quantity;
  $('#question-limit').textContent = quantity === 0 ? 'Sélectionnez au moins un module.' :
    quantity === 1 ? '1 question disponible' : `${quantity} questions disponibles`;
}

/* Le tirage répartit les questions entre les modules sélectionnés, sans doublon. */
function shuffle(values) {
  const result = [...values];
  for (let index = result.length - 1; index > 0; index--) {
    const other = Math.floor(Math.random() * (index + 1));
    [result[index], result[other]] = [result[other], result[index]];
  }
  return result;
}
function draw(selected, count) {
  const pools = shuffle(selected).map(module => shuffle(module.questions.map(question => questionKey(module, question))));
  const keys = [];
  while (keys.length < count && pools.some(pool => pool.length)) {
    for (const pool of pools) {
      if (keys.length === count) break;
      if (pool.length) keys.push(pool.pop());
    }
  }
  return shuffle(keys);
}

function startAttempt(id, keys, type) {
  state.attempts[id] = {
    type, keys, index: 0, answers: [], feedback: false, result: null,
    orders: keys.map(key => shuffle(bank.get(key).options.map((_, index) => index)))
  };
  save();
  return state.attempts[id];
}

function startExam(keys, type) {
  const old = state.attempts.exam;
  function launch() {
    startAttempt('exam', keys, type);
    location.hash = 'session';
  }
  if (!old || old.result) {
    launch();
    return;
  }
  const dialog = $('#replace-exam');
  dialog.returnValue = '';
  dialog.addEventListener('close', () => {
    if (dialog.returnValue === 'replace') launch();
  }, { once: true });
  dialog.showModal();
}

function profile() {
  const index = levelIndex();
  const level = levels[index];
  const next = levels[index + 1];
  return `<div class="page">${headline('MES RÉSULTATS', 'Mon profil', 'Retrouvez vos points, vos niveaux et vos dernières simulations.')}
    ${stats()}
    <div class="profile-grid section-block">
      <section class="panel profile-panel"><div class="profile-level"><span class="tile-icon amber">${icon(level.icon, 25)}</span><div><p class="eyebrow">NIVEAU ACTUEL</p><h2>${level.name}</h2></div></div>
        ${next ? `<p>Encore <strong>${format(next.min - state.xp)} XP</strong> pour atteindre le niveau ${next.name}.</p>
          ${meter(state.xp - level.min, 'Progression vers le niveau ' + next.name, next.min - level.min)}` : '<p>Vous avez atteint le niveau le plus élevé.</p>'}
        <ul class="badges">${levels.map((item, itemIndex) => `<li class="${itemIndex <= index ? 'earned' : ''}">
          <span class="tile-icon ${itemIndex <= index ? 'mint' : ''}">${icon(itemIndex <= index ? item.icon : 'lock', 19)}</span>
          <strong>${item.name}</strong><small>${format(item.min)} XP</small></li>`).join('')}</ul>
      </section>
      <section class="panel profile-panel"><h2>Dernières simulations</h2>
        ${state.exams.length ? `<ul class="history">${state.exams.map(exam => `<li><span>${exam.type === 'general' ? 'Simulation générale' : 'Simulation personnalisée'}
          <small>${new Intl.DateTimeFormat('fr-FR', { dateStyle: 'medium' }).format(new Date(exam.date))}</small></span>
          <strong>${exam.correct} / ${exam.total}</strong></li>`).join('')}</ul>` :
          `<p>Votre première simulation apparaîtra ici.</p>${link('Découvrir les simulations', 'simulations', 'outline')}`}
      </section>
    </div>
    <section class="panel profile-panel section-block"><h2>Progression par module</h2>
      <ul class="progress-list">${modules.map(module => `<li><span>${html(module.title)}</span><strong>${percent(module)} %</strong>${meter(percent(module), 'Progression : ' + html(module.title))}</li>`).join('')}</ul>
    </section>
    <p class="demo-note">${icon('info', 18)} ${storageAvailable ? 'Votre progression est enregistrée dans ce navigateur.' : 'Le navigateur bloque l’enregistrement. La progression sera perdue à la fermeture de cette page.'}</p>
  </div>`;
}

function assessment(id, attempt) {
  const module = moduleMap.get(id);
  const isQuiz = id !== 'exam';
  const title = isQuiz ? module.title : attempt.type === 'general' ? 'Simulation générale' : 'Simulation personnalisée';
  const back = isQuiz ? moduleRoute(module) : 'simulations';
  const backLabel = isQuiz ? 'Revenir à la fiche' : 'Revenir aux simulations';
  if (attempt.result) return results(attempt, module, title, back, backLabel);
  const index = attempt.index;
  const question = bank.get(attempt.keys[index]);
  const selected = attempt.answers[index];
  const isCorrect = selected === question.correct;
  const feedback = attempt.feedback;
  return `<div class="page narrow">
    ${link(backLabel, back, 'text-button', isQuiz ? 'book' : 'clipboard')}
    ${headline(isQuiz ? 'QUIZ DU MODULE' : 'SIMULATION', html(title),
      isQuiz ? 'Validez une réponse pour voir son explication.' : 'La correction s’affiche à la fin de la simulation.')}
    <section class="panel assessment">
      <div class="assessment-top"><span>Question <strong>${index + 1} / ${attempt.keys.length}</strong></span>
        <span>${html(question.module.title)}</span></div>
      ${meter(attempt.answers.length, 'Réponses enregistrées', attempt.keys.length)}
      <form id="answer-form" novalidate>
        <fieldset ${feedback ? 'disabled' : ''}>
          <legend id="question-title" tabindex="-1">${html(question.prompt)}</legend>
          <div class="answers">${attempt.orders[index].map((option, position) => {
            const tag = feedback && option === question.correct ? 'correct' : feedback && option === selected ? 'incorrect' : '';
            return `<label class="answer ${tag}"><input type="radio" name="answer" value="${option}" ${selected === option ? 'checked' : ''} required>
              <span class="option-key">${String.fromCharCode(65 + position)}</span><span>${html(question.options[option])}</span>
              ${tag ? icon(tag === 'correct' ? 'check' : 'x', 18) : ''}</label>`;
          }).join('')}</div>
        </fieldset>
        <p id="form-error" class="form-error" role="status"></p>
        ${feedback ? `<div class="feedback ${isCorrect ? 'correct' : 'incorrect'}" id="answer-feedback" tabindex="-1">
          ${icon(isCorrect ? 'check' : 'info')}<div><strong>${isCorrect ? 'Bonne réponse, bravo !' : 'Un point à revoir'}</strong><p>${html(question.justification)}</p></div></div>` : ''}
        <div class="actions">${feedback ? button(index + 1 === attempt.keys.length ? 'Voir mon résultat' : 'Question suivante', 'next')
          : `<button class="button primary" type="submit">${isQuiz ? 'Valider ma réponse' : index + 1 === attempt.keys.length ? 'Terminer la simulation' : 'Question suivante'}</button>`}</div>
      </form>
    </section>
  </div>`;
}

function results(attempt, module, title, back, backLabel) {
  const result = attempt.result;
  const total = attempt.keys.length;
  const next = module && modules[modules.indexOf(module) + 1];
  return `<div class="page narrow">
    ${link(backLabel, back, 'text-button', module ? 'book' : 'clipboard')}
    ${headline('RÉSULTATS', html(title), 'Découvrez votre score et reprenez les points à approfondir.')}
    <section class="panel result-summary">
      <span class="tile-icon amber">${icon('trophy', 27)}</span><h2>${result.correct === total ? 'Sans faute, bravo !' : 'Entraînement terminé'}</h2>
      <div class="result-stats">
        <div><strong>${Math.round(result.correct / total * 100)} %</strong><span>Score</span></div>
        <div><strong>${result.correct} / ${total}</strong><span>Bonnes réponses</span></div>
        <div><strong>${total - result.correct}</strong><span>Erreurs</span></div>
        <div><strong>+${format(result.xp)} XP</strong><span>Points gagnés</span></div>
      </div>
      ${module && !progressOf(module).complete ? '<p>Marquez toutes les fiches comme lues pour terminer le module.</p>' : ''}
      <div class="actions">
        ${module ? button('Refaire le quiz', 'retry', 'outline') : link('Nouvel entraînement', 'simulations', 'outline')}
        ${next ? link('Ouvrir le module suivant', moduleRoute(next), 'primary', 'book')
          : link(module && !progressOf(module).complete ? 'Reprendre la lecture' : 'Voir mon profil', module && !progressOf(module).complete ? back : 'profil', 'primary')}
      </div>
    </section>
    <section class="section-block"><div class="section-heading"><div><p class="eyebrow">QUESTION PAR QUESTION</p><h2>Correction détaillée</h2></div></div>
      <ol class="correction-list">${attempt.keys.map((key, index) => {
        const question = bank.get(key);
        const correct = attempt.answers[index] === question.correct;
        return `<li class="panel correction"><span class="status ${correct ? 'done' : 'wrong'}">${icon(correct ? 'check' : 'x', 14)} ${correct ? 'Correct' : 'À revoir'}</span>
          <p class="module-index">QUESTION ${index + 1} · ${html(question.module.title)}</p><h3>${html(question.prompt)}</h3>
          ${correct ? '' : `<p><strong>Votre réponse</strong> · ${html(question.options[attempt.answers[index]])}</p>`}
          <p><strong>Bonne réponse</strong> · ${html(question.options[question.correct])}</p>
          <p>${html(question.justification)}</p></li>`;
      }).join('')}</ol>
    </section>
  </div>`;
}

function notify(message) {
  const toast = $('#notification');
  toast.innerHTML = `${icon('check', 18)}<span>${html(message)}</span>`;
  toast.classList.add('visible');
  clearTimeout(notify.timeout);
  notify.timeout = setTimeout(() => toast.classList.remove('visible'), 4000);
}

function completeModule(module, progress) {
  if (progress.complete || !progress.quizDone || progress.read.length !== module.sections.length) return 0;
  progress.complete = true;
  return rewards.module;
}

/* Le résultat et les XP sont enregistrés ensemble pour reprendre sans double crédit. */
function finish(id, attempt) {
  const previousLevel = levelIndex();
  const correct = attempt.keys.filter((key, index) => bank.get(key).correct === attempt.answers[index]);
  let xp;
  const module = moduleMap.get(id);
  if (module) {
    const progress = progressOf(module);
    xp = correct.filter(key => !progress.correct.includes(key)).length * rewards.answer;
    progress.correct = [...new Set([...progress.correct, ...correct])];
    progress.quizDone = true;
    xp += completeModule(module, progress);
    state.modules[id] = progress;
  } else {
    xp = rewards.exam + correct.length * rewards.answer;
    state.exams.unshift({ date: new Date().toISOString(), correct: correct.length, total: attempt.keys.length, type: attempt.type });
    state.exams = state.exams.slice(0, 10);
  }
  state.xp += xp;
  attempt.result = { correct: correct.length, xp };
  attempt.feedback = false;
  save();
  render(true);
  if (levelIndex() > previousLevel) notify('Nouveau niveau : ' + levels[levelIndex()].name + ' !');
  else if (xp) notify('Bravo ! +' + format(xp) + ' XP');
}

let view = {};
function render(focus = false) {
  const parts = location.hash.slice(1).split('/');
  const [name, id, section] = parts;
  const page = name || 'accueil';
  const module = moduleMap.get(id);
  let sectionIndex = Number(section);
  let markup;
  let active;
  view = { page, module };
  if ((page === 'module' || page === 'quiz') && module) {
    active = 'modules';
    if (page === 'module') {
      const progress = progressOf(module);
      if (!Number.isInteger(sectionIndex) || sectionIndex < 0 || sectionIndex >= module.sections.length) {
        sectionIndex = module.sections.findIndex((_, index) => !progress.read.includes(index));
        if (sectionIndex < 0) sectionIndex = 0;
      }
      view.section = sectionIndex;
      if (state.lastModule !== id) {
        state.lastModule = id;
        save();
      }
      markup = lesson(module, sectionIndex);
    } else {
      const keys = module.questions.map(question => questionKey(module, question));
      const attempt = state.attempts[id] || startAttempt(id, shuffle(keys), 'quiz');
      view.attemptId = id;
      markup = assessment(id, attempt);
    }
  } else if (page === 'session' && state.attempts.exam) {
    active = 'simulations';
    view.attemptId = 'exam';
    markup = assessment('exam', state.attempts.exam);
  } else if (page === 'simulations' || page === 'session') {
    active = 'simulations';
    markup = exams();
  } else if (page === 'modules') {
    active = 'modules';
    markup = dashboard();
  } else if (page === 'profil') {
    active = 'profil';
    markup = profile();
  } else {
    active = 'modules';
    markup = home();
  }
  renderChrome(active);
  $('#contenu').innerHTML = markup;
  document.title = `${$('#contenu h1').textContent} — Plan de vol`;
  if (focus) {
    const heading = $('#answer-feedback') || $('#question-title') || $('#contenu h1');
    heading.setAttribute('tabindex', '-1');
    heading.focus({ preventScroll: true });
    if (heading.id === 'answer-feedback') heading.scrollIntoView({ block: 'nearest' });
    else window.scrollTo(0, 0);
  }
}

document.addEventListener('click', event => {
  const skip = event.target.closest('.skip');
  if (skip) {
    event.preventDefault();
    $('#contenu').focus();
    return;
  }
  const control = event.target.closest('[data-action]');
  if (!control) return;
  const action = control.dataset.action;
  const module = view.module;
  if (action === 'read' && module) {
    const progress = progressOf(module);
    if (progress.read.includes(view.section)) return;
    progress.read.push(view.section);
    const xp = completeModule(module, progress);
    state.modules[module.id] = progress;
    const previousLevel = levelIndex();
    state.xp += xp;
    save();
    if (view.section + 1 < module.sections.length) location.hash = moduleRoute(module) + '/' + (view.section + 1);
    else render(true);
    notify(levelIndex() > previousLevel ? 'Nouveau niveau : ' + levels[levelIndex()].name + ' !' :
      xp ? 'Module terminé ! +' + format(xp) + ' XP' : 'Fiche marquée comme lue.');
  } else if (action === 'general') {
    const keys = modules.flatMap(item => shuffle(item.questions).slice(0, 2).map(question => questionKey(item, question)));
    startExam(shuffle(keys), 'general');
  } else if (action === 'next' && view.attemptId) {
    const attempt = state.attempts[view.attemptId];
    if (!attempt.feedback) return;
    if (attempt.index + 1 === attempt.keys.length) finish(view.attemptId, attempt);
    else {
      attempt.index++;
      attempt.feedback = false;
      save();
      render(true);
    }
  } else if (action === 'retry' && module) {
    startAttempt(module.id, shuffle(module.questions.map(question => questionKey(module, question))), 'quiz');
    render(true);
  }
});

document.addEventListener('change', event => {
  if (event.target.name === 'modules' && event.target.form?.id === 'custom-exam') updateExamLimit(event.target.form);
  if (event.target.form?.matches('#custom-exam, #answer-form')) $('#form-error').textContent = '';
});

document.addEventListener('submit', event => {
  const form = event.target;
  if (form.id !== 'custom-exam' && form.id !== 'answer-form') return;
  event.preventDefault();
  const values = new FormData(form);
  if (form.id === 'custom-exam') {
    const chosen = values.getAll('modules').map(id => moduleMap.get(id));
    const count = Number(values.get('count'));
    const maximum = chosen.reduce((sum, module) => sum + module.questions.length, 0);
    if (Number.isInteger(count) && count > 0 && count <= maximum) startExam(draw(chosen, count), 'custom');
    else {
      $('#form-error').textContent = `Indiquez un nombre entier entre 1 et ${maximum}.`;
      $('#question-count').focus();
    }
    return;
  }
  const id = view.attemptId;
  const attempt = state.attempts[id];
  if (!attempt || attempt.feedback || attempt.result) return;
  if (!values.has('answer')) {
    $('#form-error').textContent = 'Sélectionnez une réponse pour continuer.';
    form.querySelector('input[name="answer"]').focus();
    return;
  }
  attempt.answers[attempt.index] = Number(values.get('answer'));
  if (id !== 'exam') attempt.feedback = true;
  else if (attempt.index + 1 === attempt.keys.length) {
    finish(id, attempt);
    return;
  } else attempt.index++;
  save();
  render(true);
});

window.addEventListener('hashchange', () => render(true));
render();
