const GROUPS = {
  tools:      { fr: 'Accès rapides', en: 'Quick access' },
  forms:      { fr: 'Formulaires', en: 'Forms' },
  rdv:        { fr: 'Rendez-vous', en: 'Appointments' },
  google:     { fr: 'Google Suite', en: 'Google Suite' },
  cadre:      { fr: 'Cadre de fonctionnement', en: 'Working framework' },
  campus:     { fr: 'Fonctionnement des campus', en: 'Campus operations' },
  ressources: { fr: 'Ressources éducatives et pédagogiques', en: 'Teaching resources' },
  protection: { fr: "Politiques FIS de protection de l'enfance", en: 'FIS child protection policies' },
  livret:     { fr: 'Livret ressources', en: 'Resource booklet' },
};

const DOC_GROUPS = ['cadre', 'campus', 'ressources', 'protection'];

const LINKS = [
  { g: 'tools', fr: 'Pronote', en: 'Pronote', u: 'https://2160011n.index-education.net/pronote/professeur.html' },
  { g: 'tools', fr: 'CPOMS', en: 'CPOMS', u: 'https://fishk.cpoms.net/' },
  { g: 'tools', fr: 'Unifrog', en: 'Unifrog', u: 'https://www.unifrog.org/sign-in?return=%2fteacher%2fhome' },
  { g: 'tools', fr: 'Eduka', en: 'Eduka', u: 'https://fis-hk.eduka.school/login' },
  { g: 'tools', fr: 'Engage', en: 'Engage', u: 'https://engage.fis.edu.hk/' },
  { g: 'tools', fr: 'CDI TKO (e-sidoc)', en: 'TKO library (e-sidoc)', u: 'https://cditkohk.esidoc.fr/' },
  { g: 'tools', fr: 'CDI BPR (e-sidoc)', en: 'BPR library (e-sidoc)', u: 'https://cdibprhk.esidoc.fr/' },

  { g: 'forms', fr: 'Absence (HR)', en: 'Absence (HR)', u: 'https://docs.google.com/forms/d/e/1FAIpQLSebd3MroJT1FlzVTxnEIf6JMGBgRu4UD0SF_LnB7-w1Ycx8Cw/viewform' },
  { g: 'forms', fr: 'Heures supplémentaires', en: 'Overtime declaration', u: 'https://docs.google.com/forms/d/15cQXnrPxYO-gwWauax6J9Gd79fQwun9UY_EC3N6wXDI/viewform' },
  { g: 'forms', fr: "Demande d'événement", en: 'Event request', u: 'https://docs.google.com/forms/d/e/1FAIpQLScT463S0sNNvhhjKwu3p6kcq3rRc0JAKPwOpMAckkysu99ZtA/viewform' },
  { g: 'forms', fr: 'Maintenance', en: 'Maintenance', u: 'https://docs.google.com/forms/d/e/1FAIpQLSdjnj2J-W_g9KibbV5pbFKj-Q6TcDZUp5kdGnONyH5JBl1K9w/viewform' },
  { g: 'forms', fr: 'Petty cash', en: 'Petty cash', u: 'https://drive.google.com/file/d/1-O8A7okUuSgliOtP-vkBFDLZpu9k4RW0/view' },
  { g: 'forms', fr: 'Achats (purchasing)', en: 'Purchasing', u: 'https://docs.google.com/forms/d/e/1FAIpQLSf1b2751Rc0quh5xI4J7o1VLzfCK9OHPgVaDXeBlluiwZtUWg/viewform' },

  { g: 'rdv', fr: 'RDV Mme Coupat', en: 'Book Mrs Coupat', u: 'https://calendar.app.google/cCgSvPMe7oP178gT6' },
  { g: 'rdv', fr: 'RDV Mme Blanc-Tores', en: 'Book Mrs Blanc-Tores', u: 'https://calendar.app.google/PXnnzcXZRRFoc2cM9' },
  { g: 'rdv', fr: 'RDV Mme Claire Chartrain', en: 'Book Mrs Claire Chartrain', u: 'https://calendar.app.google/oQrF72uXXJ6jphVz9' },
  { g: 'rdv', fr: 'Soutien psychologique (HoY)', en: 'Counselling booking (HoY)', u: 'https://calendar.app.google/5fXn3WGSJrPPpFme9' },

  { g: 'cadre', fr: 'Mission des enseignants', en: "Teachers' duties", u: 'https://www.education.gouv.fr/bo/13/Hebdo30/MENE1315928A.htm?cid_bo=73066' },
  { g: 'cadre', fr: 'Mission des professeurs principaux', en: "Form tutors' duties", u: 'https://www.education.gouv.fr/bo/18/Hebdo33/MENE1823888C.htm' },
  { g: 'cadre', fr: 'Fiche du RDD', en: 'RDD fact sheet', u: 'https://drive.google.com/file/d/1qiCpsTTN-2PZjLuVO_uxCnEVUELly43P/view' },
  { g: 'cadre', fr: 'COS', en: 'COS', u: 'https://drive.google.com/file/d/1UR5TcyqhZndIeqNwr9Ot624Mr3v9lInG/view' },
  { g: 'cadre', fr: 'Code de déontologie', en: 'Code of ethics', u: 'https://drive.google.com/open?id=12uRO7VLFVrQe0V6eG4z9UEJXQ0a-92u4' },
  { g: 'cadre', fr: 'Accident du travail', en: 'Workplace accident', u: 'https://docs.google.com/document/d/1LCjRIvJyUmg9spPOUFDAX2XmMSWp1dZoLpM8aY3vzc0/edit' },

  { g: 'campus', fr: 'Règlement intérieur', en: 'School rules', u: 'https://docs.google.com/document/d/12_eePuB_bzk3uRpnCrZFaQPb_W2kA1-GvHY0q6SO8rg/edit' },
  { g: 'campus', fr: 'Horaires des campus', en: 'Campus hours', u: 'https://docs.google.com/document/d/1gnQuDeplCHL85dduD9xTaYVDAn8QwOPYxGpxUWvN5YM/edit' },
  { g: 'campus', fr: "Consignes d'évacuation · BPR", en: 'Evacuation procedure · BPR', u: 'https://drive.google.com/file/d/1_24Nk0HvpcI0U7NJhffUTqYXs4i8Mhdu/view' },
  { g: 'campus', fr: "Consignes d'évacuation · TKO", en: 'Evacuation procedure · TKO', u: 'https://drive.google.com/file/d/1geuf2RGIGwESrqDS03Vg5ESGV3MLl6cl/view' },
  { g: 'campus', fr: 'Protocole de fermeture des campus', en: 'Campus closure protocol', u: 'https://drive.google.com/open?id=1Bp7li1eVt8LWcVjIpxco_n6ZVzatxBut' },

  { g: 'ressources', fr: "Guide de l'évaluation · cycle terminal", en: 'Assessment guide · Première & Terminale', u: 'https://docs.google.com/document/d/1hkYY_d47pZoa2qcW8qbKVARL2sBobZAecqrwCER6wVI/edit' },
  { g: 'ressources', fr: "Guide de l'évaluation · 3e", en: 'Assessment guide · 3e', u: 'https://docs.google.com/document/d/1hkYY_d47pZoa2qcW8qbKVARL2sBobZAecqrwCER6wVI/edit' },
  { g: 'ressources', fr: 'PAP · collège', en: 'Support plans (PAP) · middle school', u: 'https://docs.google.com/spreadsheets/d/13e_nwxamLZk1B2nBfKzaLRQUIII4KwaWYPTZeZjoj20/edit' },
  { g: 'ressources', fr: 'PAP · lycée', en: 'Support plans (PAP) · high school', u: 'https://docs.google.com/spreadsheets/d/1LjNmH52zxp5gE86mnPbUNeYGiDy9tu_rzB-cESNnxfI/edit' },
  { g: 'ressources', fr: 'Objectifs de développement durable (ODD)', en: 'Sustainable Development Goals (SDGs)', u: 'https://drive.google.com/file/d/1AE3c8JJP4oxDLLCsBePy-nOVsz6xnB_u/view' },

  { g: 'protection', fr: "Protection de l'enfance et safeguarding", en: 'Child protection and safeguarding policy', u: 'https://drive.google.com/file/d/1sG2p6_zUaxLmZvvQ_T1ej12PeWIy50Q8/view' },
  { g: 'protection', fr: 'Prévention des conduites suicidaires et protocole', en: 'Suicide prevention and protocol', u: 'https://drive.google.com/file/d/1SRSULwcU_YQTyLCalwFIv_PVwpMVm3e2/view' },
  { g: 'protection', fr: 'Réclamations et lanceurs d\'alerte', en: 'Grievance and whistleblowing policy', u: 'https://drive.google.com/file/d/1NPKFsXYokfNIrTLJfQcM1Jt8rIfHwTRO/view' },
  { g: 'protection', fr: 'Lutte contre le harcèlement', en: 'Anti-bullying policy', u: 'https://drive.google.com/file/d/1fbTpbOntkW4uOk4QK6DASto0pJ9FJYlZ/view' },
  { g: 'protection', fr: 'Prévention des drogues', en: 'Anti-drugs policy', u: 'https://drive.google.com/file/d/1h4ubsiH1Rf6-IXABe4NOdhmSojrWL-On/view' },
  { g: 'protection', fr: 'Protocole pollution et forte chaleur', en: 'Air pollution and extreme heat protocol', u: 'https://docs.google.com/document/d/1-D1vC6J2dqHs786_nKumpRAS1H9chKLPmfxTfFGMu7g/edit' },

  { g: 'livret', fr: 'Livret ressources · secondaire 2026-2027', en: 'Resource booklet · secondary 2026-2027', u: 'https://docs.google.com/document/d/18Hu1ttaS-odbnSAdoO2Dd_xv4EGA7hT1eGu_obsJK34/edit' },

  ...[['Gmail', 'https://mail.google.com'], ['Calendar', 'https://calendar.google.com'], ['Drive', 'https://drive.google.com'],
      ['Classroom', 'https://classroom.google.com'], ['Docs', 'https://docs.google.com'], ['Sheets', 'https://sheets.google.com'],
      ['Slides', 'https://slides.google.com'], ['Forms', 'https://forms.google.com'], ['Meet', 'https://meet.google.com'],
      ['Keep', 'https://keep.google.com'], ['YouTube', 'https://youtube.com'], ['Gemini', 'https://gemini.google.com']]
    .map(([n, u]) => ({ g: 'google', fr: n, en: n, u })),
];

const KINDS = {
  doc:   { fr: 'Doc', en: 'Doc' },
  sheet: { fr: 'Sheets', en: 'Sheets' },
  file:  { fr: 'Fichier', en: 'File' },
  bo:    { fr: 'BO', en: 'BO' },
};
const kindOf = u =>
  u.includes('/spreadsheets/') ? 'sheet'
  : u.includes('/document/') ? 'doc'
  : u.includes('education.gouv.fr') ? 'bo'
  : 'file';

let lang = 'fr';
try { lang = localStorage.getItem('lang') === 'en' ? 'en' : 'fr'; } catch {}

const norm = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

function renderDocs() {
  const root = document.getElementById('docs');
  if (!root) return;
  root.innerHTML = DOC_GROUPS.map(g => `
    <section class="card doc-group">
      <h2>${esc(GROUPS[g][lang])}</h2>
      <ul class="doclist">
        ${LINKS.filter(l => l.g === g).map(l => `
          <li><a href="${esc(l.u)}" target="_blank" rel="noopener">
            <span>${esc(l[lang])}</span><em class="kind kind-${kindOf(l.u)}">${KINDS[kindOf(l.u)][lang]}</em>
          </a></li>`).join('')}
      </ul>
    </section>`).join('');
}

function renderGsuite() {
  document.querySelectorAll('.gsuite').forEach(ul => {
    ul.innerHTML = LINKS.filter(l => l.g === 'google')
      .map(l => `<li><a href="${esc(l.u)}" target="_blank" rel="noopener" aria-label="${esc(l.fr)}" data-tip="${esc(l.fr)}"><img src="assets/google/${l.fr.toLowerCase()}.png" alt=""></a></li>`).join('');
  });
}

function applyLang() {
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-en]').forEach(el => {
    if (el.dataset.fr === undefined) el.dataset.fr = el.innerHTML;
    el.innerHTML = lang === 'en' ? el.dataset.en : el.dataset.fr;
  });
  document.querySelectorAll('[data-en-placeholder]').forEach(el => {
    if (el.dataset.frPlaceholder === undefined) el.dataset.frPlaceholder = el.placeholder;
    el.placeholder = lang === 'en' ? el.dataset.enPlaceholder : el.dataset.frPlaceholder;
  });
  const btn = document.getElementById('lang');
  btn.textContent = lang === 'en' ? 'FR' : 'EN';
  btn.setAttribute('aria-label', lang === 'en' ? 'Passer en français' : 'Switch to English');
  renderDocs();
  document.dispatchEvent(new Event('langchange'));
}

function setupSearch() {
  const input = document.getElementById('q');
  const list = document.getElementById('results');
  let hits = [], active = -1;

  const draw = () => {
    const q = norm(input.value.trim());
    if (!q) { list.hidden = true; return; }
    hits = LINKS.filter(l => norm(`${l.fr} ${l.en} ${GROUPS[l.g].fr} ${GROUPS[l.g].en}`).includes(q)).slice(0, 8);
    active = hits.length ? 0 : -1;
    list.innerHTML = hits.length
      ? hits.map((l, i) => `<li role="option" aria-selected="${i === active}"><a href="${esc(l.u)}" target="_blank" rel="noopener"><span>${esc(l[lang])}</span><small>${esc(GROUPS[l.g][lang])}</small></a></li>`).join('')
      : `<li class="none">${lang === 'en' ? 'No results' : 'Aucun résultat'}</li>`;
    list.hidden = false;
  };
  const move = d => {
    if (!hits.length) return;
    active = (active + d + hits.length) % hits.length;
    [...list.children].forEach((li, i) => li.setAttribute('aria-selected', i === active));
  };

  input.addEventListener('input', draw);
  input.addEventListener('focus', draw);
  input.addEventListener('keydown', e => {
    if (e.key === 'ArrowDown') { e.preventDefault(); move(1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); move(-1); }
    else if (e.key === 'Enter' && hits[active]) window.open(hits[active].u, '_blank', 'noopener');
    else if (e.key === 'Escape') { input.value = ''; list.hidden = true; }
  });
  document.addEventListener('click', e => { if (!e.target.closest('.search')) list.hidden = true; });
  document.addEventListener('keydown', e => {
    if (e.key === '/' && document.activeElement !== input) { e.preventDefault(); input.focus(); }
  });
  document.addEventListener('langchange', () => { if (!list.hidden) draw(); });
}

function setupDropdowns() {
  document.addEventListener('click', e => {
    document.querySelectorAll('details.dropdown[open]').forEach(d => { if (!d.contains(e.target)) d.open = false; });
  });
}

document.getElementById('lang').addEventListener('click', () => {
  lang = lang === 'en' ? 'fr' : 'en';
  try { localStorage.setItem('lang', lang); } catch {}
  applyLang();
});

renderGsuite();
setupSearch();
setupDropdowns();
applyLang();
