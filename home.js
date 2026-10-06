(() => {
const L = window.LAB, T = o => L.T(o), $ = s => document.querySelectorAll(s);
const put = (r, html) => $(`[data-r="${r}"]`).forEach(el => el.innerHTML = html);
const paths = [
  {t:{ko:'강의 녹화 · 이러닝',en:'Lecture capture & e-learning'},d:{ko:'대학·학원 강의실을 무인 콘텐츠 제작 공간으로 바꿉니다.',en:'Unattended content production in every lecture room.'},sols:['lecture','eseodang'],prods:['LABYII','LABYIV','ESEODANG','LABYREC','LABYLTC2']},
  {t:{ko:'의료 시뮬레이션',en:'Medical simulation'},d:{ko:'간호·의과대학 실습을 녹화하고, 평가하고, 되돌아봅니다.',en:'Record, assess and debrief clinical training.'},sols:['debriefing','clinical','simgo'],prods:['LABYSIM3','LABYCOS','LABYIV','LABYCKB02']},
  {t:{ko:'영상 플랫폼 · 방송',en:'Video platform & broadcast'},d:{ko:'만든 영상을 관리하고, 송출하고, AI로 번역합니다.',en:'Manage, stream and translate the video you make.'},cats:['cms','cast','ai'],prods:['LABYCMS','LABYVOD','LABYCAST','LABYTRANSFER']}
];
const chips = ids => `<div class="row">${ids.map(id=>{const p=L.prod(id);return `<a class="tag tag-neutral" href="product.html?id=${id}">${p.name}</a>`}).join('')}</div>`;
const solLink = id => `solution.html?id=${id}`;
L.render(() => {
  const S = L.solutions;
  put('stats', L.stats.map(([n,l]) => `<div class="cell"><div class="stat-n">${n}</div><p class="stat-l">${T(l)}</p></div>`).join(''));
  put('markets', L.markets.map((m,i) => `<div class="cell mkt"><span class="k">0${i+1} · ${T(m.t)}</span><p class="h3 mb-6">${T(m.d)}</p>${m.sols.map(id => `<a class="mkt-item" href="${solLink(id)}"><div class="img grayscale">${L.img(S[id].img,T(S[id].t))}</div><div><div class="h4">${T(S[id].t)}</div><p class="small mt-2">${T(S[id].d)}</p></div></a>`).join('')}</div>`).join(''));
  put('cats', Object.entries(L.cats).map(([k,c]) => { const ps = L.products.filter(p=>p.cat===k); return `<a class="cell" href="products.html?cat=${k}"><div class="img grayscale">${L.img(c.img,T(c.t))}</div><div class="h4">${T(c.t)}</div><p class="small">${ps.map(p=>p.name).join(' · ')}</p><span class="arw">${ps.length} ${T({ko:'개 제품',en:' products'})} ${L.ico('arrow')}</span></a>`; }).join(''));
  put('hist-mini', L.history.slice(0,3).flatMap(([y,es]) => es.slice(0,2).map(([m,t]) => `<dt class="code">${y}.${m}</dt><dd>${t}</dd>`)).join(''));
  put('case-rows', L.cases.map((c,i) => `<a href="${c.u}" target="_blank" rel="noopener" class="caserow"><span class="code">${String(i+1).padStart(2,'0')}</span><span class="h3">${T(c.n)}</span><span class="small">${T(c.d)}</span><span class="arw">${L.ico('up')}</span></a>`).join(''));
  put('case-grid', L.cases.map(c => `<a class="cell" href="${c.u}" target="_blank" rel="noopener"><span class="k m-0">${c.s.map(s=>T(S[s].t)).join(' · ')}</span><div class="h3">${T(c.n)}</div><p class="small">${T(c.d)}</p><span class="arw">${T({ko:'사례 보기',en:'Read'})} ${L.ico('up')}</span></a>`).join(''));
  put('sol-rows', Object.entries(S).map(([id,s],i) => `<a href="${solLink(id)}" class="solrow"><span class="code">${String(i+1).padStart(2,'0')}</span><div class="img wide grayscale">${L.img(s.img,T(s.t))}</div><div class="stack-sm"><span class="k m-0">${T(L.markets.find(m=>m.id===s.market).t)}</span><div class="h2 h2-sm">${T(s.t)}</div><p class="small text-body measure">${T(s.d)}</p><p class="small">${s.prods.map(p=>L.prod(p).name).join(' · ')}</p></div><span class="arw">${L.ico('arrow')}</span></a>`).join(''));
  put('prod-index', `<table class="table"><thead><tr><th>${T({ko:'분류',en:'Family'})}</th><th>${T({ko:'카테고리',en:'Category'})}</th><th>${T({ko:'모델',en:'Models'})}</th><th class="hide-sm">${T({ko:'설명',en:'About'})}</th></tr></thead><tbody>${L.fams.flatMap(f => f.cats.map((c,j) => `<tr><td class="fw-bold">${j===0?T(f.t):''}</td><td><a href="products.html?cat=${c}" class="fw-medium">${T(L.cats[c].t)}</a></td><td>${L.products.filter(p=>p.cat===c).map(p=>`<a href="product.html?id=${p.id}" class="nowrap">${p.name}</a>`).join('<br>')}</td><td class="hide-sm muted">${T(L.cats[c].d)}</td></tr>`)).join('')}</tbody></table>`);
  put('paths', paths.map((p,i) => `<div class="cell"><span class="stat-n">0${i+1}</span><div class="h3">${T(p.t)}</div><p class="small text-body">${T(p.d)}</p><div class="list-top mt-2">${(p.sols||[]).map(id=>`<a href="${solLink(id)}" class="pl">${T(S[id].t)} ${L.ico('arrow')}</a>`).join('')}${(p.cats||[]).map(c=>`<a href="products.html?cat=${c}" class="pl">${T(L.cats[c].t)} ${L.ico('arrow')}</a>`).join('')}</div><div class="mt-auto">${chips(p.prods)}</div></div>`).join(''));
  put('prod-cells', ['LABYII','ESEODANG','LABYREC','LABYSIM3','LABYCMS','LABYTRANSFER','LABYLTC2','LABYCAST'].map(id => L.prodCell(L.prod(id))).join(''));
  put('timeline', L.history.slice().reverse().map(([y,es]) => `<div class="cell"><div class="stat-n">${y}</div>${es.slice(0,3).map(([m,t])=>`<p class="small"><span class="code">${m}</span> ${t}</p>`).join('')}</div>`).join(''));
  put('contact', L.contactForm());
});
const KEY = 'lab241-v';
const setV = v => { document.body.dataset.v = v; localStorage.setItem(KEY, v); $('.vsw button').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === v)); };
document.addEventListener('DOMContentLoaded', () => {
  setV(new URLSearchParams(location.search).get('v') || 'a');
  document.querySelector('.vsw').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { setV(b.dataset.v); scrollTo(0,0); } });
});
})();
