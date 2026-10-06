(() => {
const L = window.LAB;
const KEY = 'lab241-lang', TKEY = 'lab241-theme';
const savedTheme = localStorage.getItem(TKEY); if (savedTheme) document.documentElement.dataset.theme = savedTheme;
const isDark = () => (document.documentElement.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')) === 'dark';
L.lang = localStorage.getItem(KEY) || 'ko';
L.T = o => o == null ? '' : typeof o === 'string' ? o : (o[L.lang] || o.ko);
const ICONS = {
  arrow:'<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  up:'<path d="M7 17 17 7"/><path d="M7 7h10v10"/>',
  menu:'<path d="M4 6h16"/><path d="M4 12h16"/><path d="M4 18h16"/>',
  x:'<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  phone:'<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/>',
  mail:'<rect x="2" y="4" width="20" height="16"/><path d="m22 7-10 6L2 7"/>',
  download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/>',
  monitor:'<rect x="2" y="3" width="20" height="14"/><path d="M8 21h8"/><path d="M12 17v4"/>',
  chat:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.9 4.9 1.4 1.4"/><path d="m17.7 17.7 1.4 1.4"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.3 17.7-1.4 1.4"/><path d="m19.1 4.9-1.4 1.4"/>',
  moon:'<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z"/>',
  pin:'<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>'
};
L.ico = n => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n]}</svg>`;
L.img = (src, alt, fb) => `<img src="${src}" alt="${alt||''}" loading="lazy"${fb?` onerror="this.onerror=null;this.src='${fb}'"`:''}>`;
L.prod = id => L.products.find(p => p.id === id);
L.prodCell = p => `<a class="cell" href="product.html?id=${p.id}"><div class="img grayscale">${L.img(p.img,p.name,p.fallback)}</div><div class="row between"><span class="code">${p.name}</span>${p.tag?`<span class="tag tag-outline">${p.tag}</span>`:''}</div><p class="small">${L.T(p.d)}</p><span class="arw">${L.T({ko:'자세히',en:'Details'})} ${L.ico('arrow')}</span></a>`;
L.contactForm = (opts={}) => { const T=L.T; return `<form class="cform" novalidate>
<div class="fgrid">
<div class="field"><label>${T({ko:'이름',en:'Name'})} *</label><input class="input" required></div>
<div class="field"><label>${T({ko:'기관·회사',en:'Organisation'})}</label><input class="input"></div>
<div class="field"><label>${T({ko:'연락처',en:'Phone'})} *</label><input class="input" type="tel" required></div>
<div class="field"><label>${T({ko:'이메일',en:'Email'})} *</label><input class="input" type="email" required></div>
<div class="field full"><label>${T({ko:'관심 분야',en:'Interest'})}</label><select class="input"><option>${T({ko:'선택하세요',en:'Choose one'})}</option>${Object.entries(L.solutions).map(([k,s])=>`<option${opts.sel===k?' selected':''}>${T(s.t)}</option>`).join('')}<option>${T({ko:'제품 견적',en:'Product quote'})}</option><option>${T({ko:'기타',en:'Other'})}</option></select></div>
<div class="field full"><label>${T({ko:'문의 내용',en:'Message'})}</label><textarea class="input" rows="5"></textarea></div>
<label class="check full"><input type="checkbox" required><span>${T({ko:'개인정보 수집·이용에 동의합니다. (작성자, 전화번호, 이메일 · 보유기간 5년)',en:'I agree to the collection of my name, phone and email for this inquiry (retained 5 years).'})}</span></label>
<div class="full"><button class="btn btn-primary btn-lg" type="submit">${T({ko:'문의 보내기',en:'Send inquiry'})} ${L.ico('arrow')}</button></div>
</div><div class="ok">${T({ko:'문의가 접수되었습니다. 영업일 기준 1일 이내 연락드리겠습니다.',en:'Thank you — we will reply within one business day.'})}</div></form>`; };
const fns = [];
L.render = fn => { fns.push(fn); if (L.ready) fn(); };
function head() {
  const T = L.T, page = document.body.dataset.page;
  const col = m => {
    let inner = '';
    if (m.items) inner = m.items.map(i => `<a class="mi" href="${i.href}">${T(i.t)}</a>`).join('');
    if (m.groups) inner = m.groups.map(g => `<div class="grp">${T(g.t)}</div>` + g.items.map(id => `<a class="mi" href="solution.html?id=${id}">${T(L.solutions[id].t)}</a>`).join('')).join('');
    if (m.fams) inner = L.fams.map(f => `<div class="grp">${T(f.t)}</div>` + f.cats.map(c => `<a class="mi" href="products.html?cat=${c}">${T(L.cats[c].t)}</a>`).join('')).join('');
    return `<div class="mcol"><a class="mh" href="${m.href}">${T(m.t)}</a>${inner}</div>`;
  };
  return `<div class="sh-bar"><a class="sh-logo" href="index.html" aria-label="랩241 홈"><img src="assets/logo.png" alt="Lab241 (주)랩241"></a>
<nav class="sh-menu">${L.menu.map(m => `<a href="${m.href}"${m.id===page?' aria-current="page"':''}>${T(m.t)}</a>`).join('')}</nav>
<div class="sh-tools"><div class="lang" role="group" aria-label="Language"><button type="button" data-l="ko" aria-pressed="${L.lang==='ko'}">KO</button><button type="button" data-l="en" aria-pressed="${L.lang==='en'}">EN</button></div>
<a class="btn btn-primary" href="support.html#inquiry">${T({ko:'도입 문의',en:'Contact sales'})}</a>
<button type="button" class="theme-btn" aria-label="${isDark()?'Light mode':'Dark mode'}">${L.ico(isDark()?'sun':'moon')}</button>
<button type="button" class="sh-burger" aria-label="Menu">${L.ico('menu')}</button></div></div>
<div class="sh-mega"><div class="sh-mega-in">${L.menu.map(col).join('')}</div></div>`;
}
function foot() {
  const T = L.T, c = L.company;
  return `<div class="sf-in"><div class="sf-brand"><img src="assets/logo.png" alt="Lab241"><p>${T(c.name)}<br>${T(c.addr)}<br>T. ${c.tel} · ${T({ko:'고객센터',en:'Service'})} ${c.cs}<br>F. ${c.fax} · ${c.mail}</p></div>
${L.menu.map(m => `<div><h5>${T(m.t)}</h5>${(m.items||[]).map(i=>`<a href="${i.href}">${T(i.t)}</a>`).join('')}${m.groups?m.groups.flatMap(g=>g.items).map(id=>`<a href="solution.html?id=${id}">${T(L.solutions[id].t)}</a>`).join(''):''}${m.fams?L.fams.map(f=>`<a href="products.html?fam=${f.id}">${T(f.t)}</a>`).join(''):''}</div>`).join('')}</div>
<div class="sf-bot"><div><span>© 2026 Lab241. All rights reserved.</span><a href="#">${T({ko:'개인정보처리방침',en:'Privacy'})}</a><a href="#">${T({ko:'이메일무단수집거부',en:'No email harvesting'})}</a><a href="https://blog.naver.com/lab241_com">Blog</a><a href="ia.html">${T({ko:'사이트맵',en:'Sitemap'})}</a></div></div>`;
}
function swapText() {
  document.querySelectorAll('[data-en]').forEach(el => {
    if (el.dataset.ko == null) el.dataset.ko = el.innerHTML;
    el.innerHTML = L.lang === 'en' ? el.dataset.en : el.dataset.ko;
  });
  document.documentElement.lang = L.lang;
}
function paint() {
  const sh = document.getElementById('site-head'), sf = document.getElementById('site-foot');
  if (sh) sh.innerHTML = head();
  if (sf) sf.innerHTML = foot();
  swapText();
  fns.forEach(f => f());
}
L.setLang = l => { L.lang = l; localStorage.setItem(KEY, l); paint(); };
document.addEventListener('click', e => {
  const tb = e.target.closest('.theme-btn'); if (tb) { const t = isDark() ? 'light' : 'dark'; document.documentElement.dataset.theme = t; localStorage.setItem(TKEY, t); tb.innerHTML = L.ico(t==='dark'?'sun':'moon'); return; }
  const lb = e.target.closest('.lang button'); if (lb) return L.setLang(lb.dataset.l);
  const bg = e.target.closest('.sh-burger');
  if (bg) { const h = document.getElementById('site-head'); const o = h.classList.toggle('open'); bg.innerHTML = L.ico(o?'x':'menu'); return; }
  if (e.target.closest('.sh-mega a')) document.getElementById('site-head').classList.remove('open');
});
document.addEventListener('submit', e => {
  const f = e.target.closest('.cform'); if (!f) return;
  e.preventDefault();
  if (!f.checkValidity()) { f.reportValidity(); return; }
  f.classList.add('sent');
});
document.addEventListener('DOMContentLoaded', () => {
  const sh = document.getElementById('site-head');
  if (sh) {
    sh.classList.add('sh');
    const wide = matchMedia('(min-width:1081px)');
    sh.addEventListener('mouseover', e => { if (wide.matches && e.target.closest('.sh-menu')) sh.classList.add('open'); });
    sh.addEventListener('mouseleave', () => { if (wide.matches) sh.classList.remove('open'); });
  }
  const sf = document.getElementById('site-foot'); if (sf) sf.classList.add('sf');
  L.ready = true; paint();
});
})();
