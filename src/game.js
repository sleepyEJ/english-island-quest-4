{
/* ── 규칙: 여기만 고치면 통과 기준과 문항 수가 바뀝니다 ── */
const COUNT = 10;               // 단계별 문항 수
const PASS = [70, 60, 50];      // 1차, 2차, 3차 이후 통과 기준(%)
const STAGE = [
  {n:'단어 맞히기', d:'낱말에 맞는 뜻이나 영어를 골라요.', ask:'알맞은 답을 고르세요.'},
  {n:'단어 스크램블', d:'섞인 알파벳으로 낱말을 만들어요.', ask:'알파벳을 누르거나 키보드로 쳐서 낱말을 만드세요.'},
  {n:'문장의 뜻 맞히기', d:'영어 문장의 뜻을 골라요.', ask:'문장의 뜻을 고르세요.'},
  {n:'문장 스크램블', d:'섞인 낱말로 문장을 만들어요.', ask:'낱말을 순서대로 눌러 문장을 만드세요.'}];
const NAME = 8;                 // 닉네임 길이(바이트): 영문·숫자 1, 한글 2
const LAST = UNITS.length * 4;
const READY = UNITS.filter(U => U.ready).length;   // 자료가 들어 있는 단원 수(1단원부터 차례로)

/* ── 도구 ── */
const app = document.getElementById('app');
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const T = s => esc(s.replace(/'/g, '’').replace(/"([^"]*)"/g, '“$1”'));
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const need = att => PASS[Math.min(att, PASS.length) - 1];
const needN = att => Math.ceil(COUNT * need(att) / 100);
const bytes = t => [...t].reduce((n, c) => n + (c < '\x80' ? 1 : 2), 0);
const range = n => [...Array(n).keys()];

/* ── 저장: 이 기기의 브라우저에만 남습니다. 6학년 게임(eng6-…)과 이름이 달라 기록이 섞이지 않습니다 ── */
const KEY = 'eng4-islands-v1';
let db = {people:[]};
try { const d = JSON.parse(localStorage.getItem(KEY)); if (d && Array.isArray(d.people)) db = d; } catch {}
const tab = {get:() => { try { return sessionStorage.getItem(KEY); } catch { return null; } }, set:id => { try { id ? sessionStorage.setItem(KEY, id) : sessionStorage.removeItem(KEY); } catch {} }};
const teacher = {id:'t', name:'교사용 미리 보기', pos:LAST, stars:{}, att:1};
const isT = () => location.hash === '#teacher';
let me = null, view = {s:'start'};
const store = () => { try { localStorage.setItem(KEY, JSON.stringify(db)); } catch {} };
const save = () => { if (me !== teacher) store(); };
/* 이어하기 코드(5자리, 예: K4827): 닉네임과 학생 고유 번호로 정해져 진도가 나가도 바뀌지 않습니다. 이 기기에 저장된 기록을 찾는 데만 씁니다.
   같은 닉네임이라도 고유 번호가 다르면 코드가 다릅니다. 헷갈리는 I, O는 쓰지 않습니다. */
const AZ = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
const pin = p => { let h = 11; for (const c of plain(p.name)) h = (h * 131 + c.codePointAt(0)) % 1000003; const n = (h * 7919 + p.no * 104729) % 240000; return AZ[n / 10000 | 0] + String(n % 10000).padStart(4, '0'); };
const byPin = (name, t) => { const c = t.toUpperCase().replace(/[\s-]/g, ''); if (c.length !== 5) return; const k = c[0] + c.slice(1).replace(/O/g, '0').replace(/[IL]/g, '1');
  return db.people.find(p => plain(p.name) === plain(name) && pin(p) === k); };
/* 다른 기기로 옮기는 코드: 통과한 단계 수, 단계별 별(1~3개), 학생 고유 번호를 담습니다. 검사 값에 닉네임을 섞어 닉네임이 다르거나 6학년 게임의 코드이면 열리지 않습니다.
   헷갈리는 0, 1, I, L, O는 쓰지 않습니다. */
const ABC = '23456789ABCDEFGHJKMNPQRSTUVWXYZ', B = BigInt(ABC.length), CK = 967n, IDS = 961;
const plain = n => n.normalize('NFC').replace(/\s/g, '').toLowerCase();
const check = (v, name) => { let h = 11n; for (const c of plain(name)) h = (h * 131n + BigInt(c.codePointAt(0))) % 1000003n; return (v * 7919n + h) % CK; };
const mkCode = p => { let v = 0n; for (let g = p.pos - 1; g >= 0; g--) v = v * 3n + BigInt((p.stars[g] || 1) - 1); v = (v * BigInt(LAST + 1) + BigInt(p.pos)) * BigInt(IDS) + BigInt(p.no);
  let n = v * CK + check(v, p.name), c = ''; while (n) { c = ABC[Number(n % B)] + c; n /= B; } return c.padStart(6, ABC[0]).match(/.{1,4}/g).join('-'); };
const readCode = (name, t) => { const c = t.toUpperCase().replace(/[\s-]/g, ''); if (c.length < 6 || ![...c].every(x => ABC.includes(x))) return null;
  let n = 0n; for (const x of c) n = n * B + BigInt(ABC.indexOf(x)); let v = n / CK; if (n % CK !== check(v, name)) return null;
  const no = Number(v % BigInt(IDS)); v /= BigInt(IDS); const pos = Number(v % BigInt(LAST + 1)); v /= BigInt(LAST + 1);
  const o = {no, pos, stars:{}}; for (let g = 0; g < pos; g++) { o.stars[g] = Number(v % 3n) + 1; v /= 3n; } return v === 0n ? o : null; };
const newNo = () => { let n; do n = Math.random() * IDS | 0; while (db.people.some(p => p.no === n) && db.people.length < IDS); return n; };
if (db.people.filter(p => !Number.isInteger(p.no)).map(p => p.no = newNo()).length) store();

/* ── 발음 듣기 ── */
const synth = window.speechSynthesis;
const say = t => { if (!synth) return; synth.cancel(); const u = new SpeechSynthesisUtterance(t); u.lang = 'en-US'; u.rate = .85;
  const v = synth.getVoices().find(v => /^en[-_]US/.test(v.lang)) || synth.getVoices().find(v => /^en/.test(v.lang)); if (v) u.voice = v; synth.speak(u); };
const ear = t => synth ? `<button class="say" data-say="${esc(t)}" aria-label="발음 듣기">${EAR}</button>` : '';

/* ── 문제 만들기 ── */
/* 단계마다 쓰는 자료: 철자 맞추기에는 세 글자 이상인 낱말, 문장 맞추기에는 낱말이 셋 이상인 문장만 씁니다. */
const pool = g => { const U = UNITS[g >> 2]; return [U.words, U.words.filter(w => w.en.length > 2), U.sents, U.sents.filter(s => s.en.split(' ').length > 2)][g % 4]; };
const parts = (g, it) => g % 4 === 1 ? [...it.en] : it.en.split(' ');
const glue = g => g % 4 === 1 ? '' : ' ';
const bare = s => s.toLowerCase().replace(/[.,!?]/g, '').split(/\s+/);
const alike = (a, b) => { const y = bare(b); return bare(a).filter(w => y.includes(w)).length; };
/* 조각을 섞습니다. 섞은 결과가 정답과 같으면 다시 섞습니다. */
const mix = W => { let r; do r = shuffle(range(W.length)); while (new Set(W).size > 1 && r.every((x, i) => W[x] === W[i])); return r; };
function question(g, k, n) {
  const P = pool(g), it = P[k], others = range(P.length).filter(i => i !== k), s = g % 4;
  if (s === 0) return {k, dir:n % 2, opts:shuffle([k, ...shuffle(others).slice(0, 3)])};   // dir 0: 영어→뜻, 1: 뜻→영어. 5문제씩
  if (s === 2) return {k, opts:shuffle([k, ...shuffle(shuffle(others).sort((a, b) => alike(P[b].en, it.en) - alike(P[a].en, it.en)).slice(0, 5)).slice(0, 3)])};
  return {k, order:mix(parts(g, it)), picks:[]};
}
function newRun(g) {
  const all = range(pool(g).length), first = g === me.pos ? (me.miss || []) : [];
  const ks = shuffle([...first, ...shuffle(all.filter(k => !first.includes(k)))].slice(0, COUNT));
  return {g, i:0, res:[], done:false, att:g === me.pos ? me.att : 1, qs:ks.map((k, n) => question(g, k, n))};
}

/* ── 화면 ── */
let lastS = '';
function go(s, o = {}) { view = {s, ...o}; draw(); }
function draw() {
  const key = view.s + (view.m ?? '') + (view.u ?? '') + (me?.run?.i ?? '') + (me?.rv ? me.rv.i + me.rv.step : '');
  app.innerHTML = SCREEN[view.s]();
  if (view.s === 'map') layMap();
  syncPad();
  if (key !== lastS) { scrollTo(0, 0); lastS = key; }
  const f = app.querySelector('[data-focus]'); if (f) f.focus({preventScroll:true});
  /* 작은 화면에서 해설과 ‘다음’ 단추가 가려지지 않게 합니다. */
  if (view.s === 'quiz' && me.run.done || view.s === 'review' && rvw()?.msg) { const e = [...app.querySelectorAll('.fb, .act')].pop(); const b = e.getBoundingClientRect().bottom - innerHeight + 14; if (b > 0) scrollBy({top:b}); }
}
const back = (act, t) => `<button class="sub" data-a="${act}">${t}</button>`;
const codeBox = move => `<div class="mine"><p>내 이어하기 코드 <b class="code">${pin(me)}</b> 닉네임과 함께 적어 두세요.</p>${move ? `<details><summary>다른 기기로 옮기기</summary><p>다른 기기에서 ‘이어서 하기’를 누르고, 닉네임과 아래의 긴 코드를 쓰세요.<br>긴 코드는 진도가 나가면 바뀌어요. 옮기기 바로 전에 확인하세요.</p><p><b class="long">${mkCode(me)}</b></p></details>` : ''}</div>`;
const nStars = p => Object.values(p.stars).reduce((a, b) => a + b, 0);
const where = pos => pos >= LAST ? '12단원까지 모두 통과' : UNITS[pos >> 2].ready ? `${(pos >> 2) + 1}단원 ${STAGE[pos % 4].n}` : `${pos >> 2}단원까지 통과`;

const SCREEN = {
start: () => `<header class="hero"><h1><span>English Island</span> <span>for 4th Grade</span></h1>${HERO}</header><main class="wrap">${!view.m ? `<div class="doors"><button class="go" data-a="open" data-v="new">새로 시작하기</button><button class="go alt" data-a="open" data-v="resume">이어서 하기</button></div>`
: view.m === 'new' ? `<section class="panel"><h2>새로 시작하기</h2>
<form data-f="new"><label for="nw" style="margin-top:14px">닉네임을 쓰세요. (한글 4글자, 영문이나 숫자 8글자까지)</label><input id="nw" autocomplete="off" required data-focus>${view.err ? `<p class="fb no" role="alert">${view.err}</p>` : ''}<div class="row end act"><button type="button" class="sub" data-a="start">뒤로</button><button class="go">${view.dup ? '그래도 새로 시작하기' : '출발하기'}</button></div></form></section>`
: `<section class="panel"><h2>이어서 하기</h2><p style="margin:4px 0 14px">닉네임과 코드가 모두 맞아야 해요.</p>
<form data-f="resume"><div class="two"><div><label for="nm">닉네임</label><input id="nm" maxlength="12" autocomplete="off" required data-focus></div><div><label for="cd">이어하기 코드 (예: K4827)</label><input id="cd" maxlength="34" autocomplete="off" autocapitalize="characters" autocorrect="off" spellcheck="false" required></div></div>${view.err ? `<p class="fb no" role="alert">${view.err}</p>` : ''}<div class="row end act"><button type="button" class="sub" data-a="start">뒤로</button><button class="go">이어서 하기</button></div></form></section>`}</main>`,

students: () => `<main class="wrap"><div class="row" style="margin-bottom:14px">${back('map', '지도로')}</div><section class="panel"><h1 style="font-size:30px">이 기기의 학생 기록</h1><p style="margin:6px 0 14px">코드를 잊은 학생에게 알려 주세요. 다른 기기의 기록은 보이지 않습니다.</p>
${db.people.length ? `<div class="people">${db.people.map(p => `<div class="person"><div class="pick"><b>${esc(p.name)}</b>${where(p.pos)}<br>이어하기 코드 <b class="code">${pin(p)}</b><br>다른 기기로 옮기는 코드 <span class="long">${mkCode(p)}</span></div><button class="del" data-a="del" data-v="${p.id}">${view.del === p.id ? '정말 삭제' : '삭제'}</button></div>`).join('')}</div>` : '<p>아직 기록이 없습니다.</p>'}</section></main>`,

map: () => `<header class="top"><h1>${me === teacher ? me.name : `${esc(me.name)}의 탐험 지도`}</h1><div class="row"><span>${me === teacher ? '모든 단계 열림' : `${where(me.pos)} · 별 ${nStars(me)} / ${LAST * 3}`}</span>${me.pos >= LAST ? back('cert', '완주 증서') : ''}${me === teacher ? back('students', '학생 기록') : ''}${back('start', '처음 화면')}</div></header>${me === teacher ? '' : codeBox(true)}
<main style="flex:1;padding-bottom:30px"><div class="map"></div></main>`,

unit: () => { const u = view.u, U = UNITS[u]; return `<main class="wrap"><div class="row" style="justify-content:space-between;margin-bottom:14px">${back('map', '지도로')}${back('study', '낱말과 문장 미리 보기')}</div><section class="panel"><div class="uhead"><div><p>${u + 1}단원</p><h1>${T(U.t)}</h1><p>${U.k}</p></div>${isle(u)}</div><ol class="steps">${STAGE.map((S, s) => { const g = u * 4 + s, on = g === me.pos, ok = g < me.pos;
  const st = me.stars[g], info = ok ? (st ? stars(st) : '통과했어요.') : on ? `${me.att}차 도전 · ${COUNT}문제 중 ${needN(me.att)}문제를 맞히면 통과` : '앞 단계를 통과하면 열려요.';
  const run = me.run && me.run.g === g && me.run.res.length;
  return `<li class="${on ? 'now' : ok ? '' : 'off'}"><span class="no">${s + 1}</span><div><h2>${S.n}</h2><p>${S.d}</p><p>${info}</p></div>${on && me.rv ? `<div class="pair"><button class="go" data-a="review">복습하기</button><button class="go" data-a="play" data-v="${g}">바로 재도전</button></div>` : on || ok ? `<button class="go" data-a="play" data-v="${g}">${run ? '이어서 하기' : on ? '도전하기' : me === teacher ? '열어 보기' : '다시 하기'}</button>` : '<span></span>'}</li>`; }).join('')}</ol></section></main>`; },

study: () => { const U = UNITS[view.u]; return `<main class="wrap"><div class="row" style="margin-bottom:14px">${back('unit', '단원으로')}</div><section class="panel"><h1 style="font-size:30px">${view.u + 1}단원 미리 보기</h1>
<h2 style="margin-top:18px">꼭 알아 둘 점</h2><ul style="margin:8px 0 22px;padding-left:22px">${U.tips.map(t => `<li>${T(t)}</li>`).join('')}</ul>
<h2>주요 낱말</h2><ul class="list">${U.words.map(w => `<li><span><b>${T(w.en)}</b><br>${w.ko}</span>${ear(w.en)}</li>`).join('')}</ul>
<h2>주요 문장</h2><ul class="list">${U.sents.map(w => `<li><span><b>${T(w.en)}</b><br>${T(w.ko)}</span>${ear(w.en)}</li>`).join('')}</ul></section></main>`; },

quiz: () => { const r = me.run, g = r.g, s = g % 4, q = r.qs[r.i], P = pool(g), it = P[q.k], ok = r.res.filter(Boolean).length, n = needN(r.att), last = r.res[r.i];
  const x = i => 4 + 92 * i / COUNT;
  let body = '', ask = STAGE[s].ask;
  if (s === 0 || s === 2) { const enAsk = s === 2 || !q.dir; if (s === 0) ask = enAsk ? '낱말의 뜻을 고르세요.' : '알맞은 영어 낱말을 고르세요.';
    body = `<p class="ask">${T(enAsk ? it.en : it.ko)} ${enAsk ? ear(it.en) : ''}</p><div class="opts">${q.opts.map((o, i) => `<button class="opt ${r.done ? (o === q.k ? 'good' : o === q.ans ? 'bad' : '') : ''}" data-a="choose" data-v="${o}" ${r.done ? 'disabled' : ''}><b>${i + 1}</b><span>${T(enAsk ? P[o].ko : P[o].en)}</span></button>`).join('')}</div>`; }
  else { const W = parts(g, it), abc = s === 1, tile = (w, i) => `<button class="tile ${abc ? 'letter' : ''}" data-a="unpick" data-v="${i}" ${r.done ? 'disabled' : ''}>${T(W[w])}</button>`;
    const line = abc ? `<div class="cells" aria-label="내가 만든 낱말">${W.map((_, i) => i < q.picks.length ? `<button data-a="unpick" data-v="${i}" ${r.done ? 'disabled' : ''}>${W[q.picks[i]]}</button>` : '<span></span>').join('')}</div>`
      : `<div class="line" aria-label="내가 만든 문장">${q.picks.map(tile).join('') || '아래 낱말을 순서대로 누르세요.'}</div>`;
    body = `<p class="ask">${T(it.ko)}</p>${line}<div class="tiles">${q.order.map(w => `<button class="tile ${abc ? 'letter' : ''} ${q.picks.includes(w) ? 'used' : ''}" data-a="tile" data-v="${w}">${T(W[w])}</button>`).join('')}</div>${r.done ? '' : `<p style="margin-top:12px">${abc ? '고치려면 위에 놓은 알파벳이나 키보드의 지우기 키를 누르세요.' : '잘못 눌렀으면 위에 놓은 낱말을 다시 누르세요.'}</p><div class="row end act">${abc ? padBtn() : ''}<button class="go" data-a="check" ${q.picks.length < W.length ? 'disabled' : ''}>확인</button></div>`}`; }
  const fb = r.done ? `<div class="fb ${last ? '' : 'no'}" role="status"><h3>${last ? '맞았어요!' : '아쉬워요. 정답을 확인하세요.'}</h3><div class="row" style="flex-wrap:nowrap"><div style="flex:1"><p class="en">${T(it.en)}</p><p>${T(it.ko)}</p></div>${ear(it.en)}</div></div><div class="row end act"><button class="go" data-a="next" data-focus>${r.i + 1 < COUNT ? '다음 문제' : '결과 보기'}</button></div>` : '';
  return `<main class="wrap"><div class="row" style="justify-content:space-between">${back('unit', '그만하기')}<span class="hd" style="font-size:20px">${(g >> 2) + 1}단원 · ${STAGE[s].n}</span></div>
<div class="bar" aria-hidden="true">${range(COUNT).map(i => `<i class="${i < r.res.length ? (r.res[i] ? 'o' : 'x') : ''}" style="left:${x(i + 1)}%"></i>`).join('')}<div style="position:absolute;bottom:22px;left:${x(r.res.length)}%;margin-left:-31px;width:62px">${boat().replace('class="boat"', 'width="62" height="58"')}</div></div>
<div class="stat"><span>${r.i + 1} / ${COUNT}번</span><span>맞힌 문제 ${ok}개 · ${ok >= n ? '통과 기준을 넘었어요' : `통과까지 ${n - ok}개`}</span></div>
<section class="panel"><p>${ask}</p>${body}${fb}</section></main>`; },

result: () => { const o = view.o, u = o.g >> 2, s = o.g % 4, P = pool(o.g), pct = Math.round(o.ok / COUNT * 100), end = s === 3, full = o.ok === COUNT, fin = o.g + 1 >= LAST, more = UNITS[u + 1]?.ready;
  const title = o.pass ? (end ? `${u + 1}단원을 마쳤어요!` : `${STAGE[s].n} 통과!`) : '조금만 더 연습해요';
  const nx = o.pass ? (o.old ? '' : fin ? '섬 12개를 모두 탐험했어요!' : end ? (more ? `${u + 2}단원 섬이 열렸어요.` : `${u + 2}단원 섬은 아직 준비 중이에요.`) : `다음 단계는 ${STAGE[s + 1].n}예요.`.replace('스크램블예요', '스크램블이에요')) : o.old ? '이미 통과한 단계라서 진도는 그대로예요.' : `복습하거나 바로 다시 도전하세요. ${o.att + 1}차 도전은 ${needN(o.att + 1)}문제(${need(o.att + 1)}%)만 맞히면 통과해요.`;
  /* 만점이면 ‘다음 단계’만, 만점이 아니면 ‘다시 하기’도 함께 보여 줍니다. 통과하지 못하면 ‘복습하기’와 ‘바로 재도전’입니다. */
  const next = fin ? `<button class="go" data-a="cert" data-focus>완주 증서 보기</button>` : !end ? `<button class="go" data-a="play" data-v="${o.g + 1}" data-focus>다음 단계</button>` : more ? `<button class="go" data-a="isle" data-v="${u + 1}" data-focus>다음 단원</button>` : `<button class="go" data-a="map" data-focus>지도 보기</button>`;
  const btn = o.pass ? (full ? '' : `<button class="go alt" data-a="play" data-v="${o.g}">다시 하기</button>`) + next : `<button class="go" data-a="review" data-focus>복습하기</button><button class="go alt" data-a="play" data-v="${o.g}">바로 재도전</button>`;
  return `<main class="wrap"><section class="panel res"><p>${u + 1}단원 · ${STAGE[s].n} · ${o.old ? '다시 하기' : o.att + '차 도전'}</p><h1>${title}</h1>${o.pass ? stars(o.st) : ''}<p class="big">${o.ok} / ${COUNT}</p>
<div class="meter" role="img" aria-label="정답률 ${pct}%, 통과 기준 ${o.need}%"><i style="width:${pct}%"></i><u style="left:${o.need}%"></u><span style="left:${o.need}%">통과 기준 ${o.need}%</span></div>
${nx ? `<p class="next">${nx}</p>` : ''}${o.pass && me !== teacher ? codeBox() : ''}<div class="btns">${btn}</div>${o.miss.length ? `<h2 style="text-align:left;margin-top:26px">틀린 문제</h2><ul class="list" style="text-align:left;margin-bottom:0">${o.miss.map(k => `<li><span><b>${T(P[k].en)}</b><br>${T(P[k].ko)}</span>${ear(P[k].en)}</li>`).join('')}</ul>` : ''}</section></main>`; },

review: () => { const v = rvw(), g = v.g, s = g % 4, it = pool(g)[v.items[v.i]], word = s < 2, tip = word ? '' : UNITS[g >> 2].tips[it.tip];
  const head = `<div class="row" style="justify-content:space-between;margin-bottom:14px">${back('unit', '나중에 하기')}<span class="hd" style="font-size:20px">복습 ${v.i + 1} / ${v.items.length} · ${STAGE[s].n}</span></div>`;
  let h = '';
  if (v.step === 'card') {
    const ex = s ? '' : `<div class="hint"><h3>교과서에서는 이렇게 써요</h3><p style="font-size:20px"><b>${markIn(it.ex, it.en)}</b> ${ear(it.ex)}</p><p>${it.exko}</p></div>`;
    h = word ? `<p>${s ? '철자를 하나씩 보며 소리 내어 읽으세요.' : '낱말과 뜻을 소리 내어 읽으세요.'}</p><p class="ask"><span class="key">${T(it.en)}</span> ${ear(it.en)}</p><p style="font-size:21px">${it.ko}</p>${s ? `<div class="hint"><h3>철자 힌트</h3><p class="parts">${(it.sp || it.en.split('').join(' ')).replace(/·/g, ' · ')}</p><p>모두 ${it.en.length}글자예요.</p></div>` : ex}`
      : `<p>${s === 2 ? '묶음마다 뜻을 보며 앞에서부터 읽으세요.' : '영어는 이 순서로 말해요. 소리 내어 읽으세요.'}</p><p class="ask">${T(it.en)} ${ear(it.en)}</p><p style="font-size:20px">${T(it.ko)}</p><div class="chunks">${it.ch.map(c => `<div class="${c.key ? 'k' : ''}"><b>${T(c.en)}</b>${T(c.ko)}</div>`).join('')}</div><div class="hint"><h3>힌트</h3><p>${T(tip)}</p></div>`;
    h += `<div class="row end act"><button class="go" data-a="try" data-focus>연습하기</button></div>`;
  } else if (v.step === 'try') {
    if (s === 0) h = `<p>빨간 낱말의 뜻을 고르세요.</p><p class="ask">${markIn(it.ex, it.en)}</p>${v.hint ? `<div class="hint"><h3>힌트</h3><p>${it.exko}</p></div>` : ''}`;
    if (s === 2) h = `<p>빨간 부분의 뜻을 고르세요.</p><p class="ask">${it.ch.map(c => c.key ? `<span class="key">${T(c.en)}</span>` : T(c.en)).join(' ')}</p><div class="hint"><h3>힌트</h3><p>${T(tip)}</p>${v.hint ? `<p>나머지는 ${it.ch.filter(c => !c.key).map(c => `<b>${T(c.en)}</b> ${T(c.ko)}`).join(', ')}</p>` : ''}</div>`;
    if (s === 0 || s === 2) h += `<div class="opts">${v.opts.map((o, i) => `<button class="opt ${v.wrong.includes(o) ? 'bad' : ''}" data-a="mean" data-v="${esc(o)}" ${v.wrong.includes(o) ? 'disabled' : ''}><b>${i + 1}</b>${T(o)}</button>`).join('')}</div>${v.hint ? '' : '<div class="row end act"><button class="sub" data-a="hint">힌트 보기</button></div>'}`;
    if (s === 1) h = `<p>첫 글자는 놓아 두었어요. 다음 글자부터 누르거나 키보드로 치세요.</p><p class="ask">${it.ko}</p><div class="cells">${[...it.en].map((c, i) => i < v.n ? `<span class="${i ? '' : 'fix'}">${c}</span>` : '<span></span>').join('')}</div><div class="tiles">${v.order.map(i => `<button class="tile letter ${v.used.includes(i) ? 'used' : ''}" data-a="letter" data-v="${i}">${it.en[i]}</button>`).join('')}</div>${v.hint ? `<div class="hint"><h3>힌트</h3><p>다음 글자: <b>${it.en[v.n]}</b></p></div>` : ''}<div class="row end act">${padBtn()}${v.hint ? '' : '<button class="sub" data-a="hint">다음 글자 힌트 보기</button>'}</div>`;
    if (s === 3) h = `<p>묶음을 순서대로 누르세요.</p><p class="ask">${T(it.ko)}</p><div class="line">${range(v.n).map(i => `<span class="tile">${T(it.ch[i].en)}</span>`).join('') || '첫 묶음부터 누르세요.'}</div><div class="tiles">${v.order.map(i => `<button class="tile ${i < v.n ? 'used' : ''}" data-a="chunk" data-v="${i}">${T(it.ch[i].en)}</button>`).join('')}</div>
<div class="hint"><h3>힌트</h3><p>${T(tip)}</p>${v.hint ? `<p>다음 묶음의 뜻은 <b>${T(it.ch[v.n].ko)}</b></p>` : ''}</div>${v.hint ? '' : '<div class="row end act"><button class="sub" data-a="hint">다음 묶음 힌트 보기</button></div>'}`;
    if (v.msg) h += `<p class="fb no" role="status">${v.msg}</p>`;
  } else h = `<div class="fb" style="margin:0"><h3>맞았어요!</h3><div class="row" style="flex-wrap:nowrap"><div style="flex:1"><p class="en">${T(it.en)}</p><p>${T(it.ko)}</p></div>${ear(it.en)}</div></div><div class="row end act"><button class="go" data-a="rnext" data-focus>${v.i + 1 < v.items.length ? '다음 복습' : me.rv === v ? '다시 도전하러 가기' : '복습 마치기'}</button></div>`;
  return `<main class="wrap">${head}<section class="panel">${h}</section></main>`; },

cert: () => `<main class="wrap"><section class="panel res"><svg viewBox="0 0 100 94" width="170" aria-hidden="true">${FOX}</svg><h1>영어 섬 완주 증서</h1><p class="big" style="font-size:48px;margin:12px 0">${esc(me.name)}</p><p>4학년 영어 1단원부터 12단원까지 48단계를 모두 통과했습니다.</p><p style="margin:12px 0 22px">모은 별 ${nStars(me)} / ${LAST * 3}</p><button class="go" data-a="map">지도로</button></section></main>`
};
const markIn = (full, w) => { const f = full.toLowerCase(), l = w.toLowerCase(); let i = f.search(new RegExp('\\b' + l + '\\b')); if (i < 0) i = f.search(new RegExp('\\b' + l));   // cookie → cookies처럼 뒤가 붙은 꼴도 찾습니다.
  return T(full.slice(0, i)) + `<span class="key">${T(full.slice(i, i + w.length))}</span>` + T(full.slice(i + w.length)); };

/* ── 지도 배치 ── */
function layMap() {
  const m = app.querySelector('.map'); if (!m) return;
  const w = m.clientWidth, c = w > 860 ? 4 : w > 560 ? 3 : 2, h = 206, rows = Math.ceil(12 / c);
  const at = i => { const r = i / c | 0, k = i % c; return [(r % 2 ? c - 1 - k : k) * w / c + w / c / 2, r * h + 12 + (k % 2) * 18]; };
  m.style.height = rows * h + 30 + 'px';
  const pts = range(12).map(at).map(([x, y]) => [x, y + 74]), cur = Math.min(READY - 1, me.pos >> 2);
  const wave = range(rows * 3).map(i => `<path d="M${(i * 137 + 40) % w} ${i * 66 + 30}q9-9 18 0t18 0" fill="none" stroke="#74B232" stroke-width="4" stroke-linecap="round"/>`).join('');
  m.innerHTML = `<svg aria-hidden="true">${wave}<polyline points="${pts.join(' ')}" fill="none" stroke="#3F6F12" stroke-width="7" stroke-linecap="round" stroke-dasharray="2 17"/></svg>` + UNITS.map((U, i) => { const [x, y] = at(i), open = U.ready && i * 4 <= me.pos, n = Math.max(0, Math.min(4, me.pos - i * 4));
    return `<button class="isle ${open ? '' : 'lock'}" style="left:${x}px;top:${y}px" data-a="isle" data-v="${i}">${isle(i)}${i === cur && open && me !== teacher ? boat() : ''}<span class="hd">${i + 1}단원</span><span>${open ? (n === 4 ? '통과' : `${n} / 4단계`) : U.ready ? '잠김' : '준비 중'}</span></button>`; }).join('');
}
let mw = 0; addEventListener('resize', () => { if (view.s === 'map' && innerWidth !== mw) { mw = innerWidth; layMap(); } });
let tt; const toast = t => { document.querySelector('.toast')?.remove(); const d = document.createElement('div'); d.className = 'toast'; d.setAttribute('role', 'status'); d.textContent = t; document.body.append(d); clearTimeout(tt); tt = setTimeout(() => d.remove(), 2600); };

/* ── 진행 ── */
function answer(ok) { const r = me.run; r.res[r.i] = !!ok; r.done = true; save(); draw(); }
function finish() {
  const r = me.run, ok = r.res.filter(Boolean).length, old = r.g < me.pos, nd = need(r.att), pass = ok * 100 >= nd * COUNT;
  const miss = r.qs.filter((q, i) => !r.res[i]).map(q => q.k), st = ok * 100 >= 90 * COUNT ? 3 : ok * 100 >= 70 * COUNT ? 2 : 1;
  const o = {g:r.g, ok, att:r.att, need:nd, pass, old, miss, st};
  if (pass) { me.stars[r.g] = Math.max(st, me.stars[r.g] || 0); if (!old) { me.pos++; me.att = 1; me.miss = null; me.rv = null; } }
  else if (!old) { me.att++; me.miss = miss; me.rv = item({g:r.g, items:miss, i:0}); }
  else me.rx = item({g:r.g, items:miss, i:0});
  me.run = null; save(); go('result', {u:r.g >> 2, o});
}
const answerKo = (g, it) => g % 4 ? it.ch.find(c => c.key).ko : it.ko;   // 복습에서 고를 뜻
function item(v) { const s = v.g % 4, P = pool(v.g), it = P[v.items[v.i]]; Object.assign(v, {step:'card', hint:0, n:0, wrong:[], used:[], msg:''});
  if (s === 1) { v.order = mix([...it.en]); v.used = [0]; v.n = 1; }
  if (s === 3) v.order = mix(it.ch.map(c => c.en));
  if (s === 0 || s === 2) { const k = answerKo(v.g, it); v.opts = shuffle([k, ...shuffle([...new Set(P.map(p => answerKo(v.g, p)))].filter(x => x !== k)).slice(0, 3)]); }
  return v; }
/* 다시 하기에서 틀린 문제의 복습(rx)이 있으면 그것을, 없으면 지금 단계의 복습(rv)을 엽니다. */
const rvw = () => me.rx || me.rv;
function enter(p) { me = p; me.rx = null; tab.set(p.id); save(); if (p.run) go('quiz', {u:p.run.g >> 2}); else go('map'); }

/* ── 단어 스크램블을 키보드로 치기 ──
   키보드가 달린 기기에서는 그냥 치면 됩니다. 휴대폰과 태블릿에서는 ‘자판으로 쓰기’를 누르면 화면 자판이 열립니다.
   화면 자판이 닫히지 않도록, 화면을 새로 그려도 지워지지 않는 보이지 않는 입력 칸(pad)을 #app 밖에 둡니다. */
const pad = document.createElement('input');
Object.assign(pad, {id:'pad', type:'text', autocomplete:'off', spellcheck:false, tabIndex:-1, lang:'en'});
for (const [k, v] of Object.entries({autocapitalize:'off', autocorrect:'off', enterkeyhint:'done', 'aria-label':'영어 낱말 쓰기'})) pad.setAttribute(k, v);
document.body.append(pad);
let padOn = false;
const TOUCH = matchMedia('(any-pointer: coarse)').matches;
const padBtn = () => TOUCH ? `<button class="sub" data-a="pad">${padOn ? '자판 닫기' : '자판으로 쓰기'}</button>` : '';
/* 지금 낱말을 칠 수 있는 화면이면 낱말(W), 놓은 알파벳(used)을 돌려줍니다. */
function spelling() {
  if (!me) return null;
  if (view.s === 'quiz' && me.run && me.run.g % 4 === 1 && !me.run.done) { const q = me.run.qs[me.run.i]; return {quiz:true, W:pool(me.run.g)[q.k].en, used:q.picks, q}; }
  if (view.s === 'review') { const v = rvw(); if (v && v.g % 4 === 1 && v.step === 'try') return {quiz:false, W:pool(v.g)[v.items[v.i]].en, used:v.used}; }
  return null;
}
const typed = () => { const c = spelling(); return c ? (c.quiz ? c.used.map(i => c.W[i]).join('') : c.W.slice(0, c.used.length)) : ''; };
function typeLetter(ch) {
  const c = spelling(); if (!c) return;
  const i = range(c.W.length).find(i => !c.used.includes(i) && c.W[i].toLowerCase() === ch.toLowerCase());
  if (i === undefined) { if (c.used.length < c.W.length) toast(`남은 알파벳에 ${ch.toLowerCase()} 글자가 없어요.`); return; }
  ACT[c.quiz ? 'tile' : 'letter'](i);
}
function eraseLetter() { const c = spelling(); if (c?.quiz && c.used.length) ACT.unpick(c.used.length - 1); }
function syncPad() {
  const on = padOn && !!spelling(); document.body.classList.toggle('typing', on); pad.hidden = !on;
  if (!on) { if (document.activeElement === pad) pad.blur(); pad.value = ''; return; }
  const t = typed(); if (pad.value !== t) pad.value = t;
  if (document.activeElement !== pad) { pad.focus({preventScroll:true}); app.querySelector('.ask').scrollIntoView({block:'start'}); }
}
pad.addEventListener('input', () => {
  const t = pad.value, now = typed(), c = spelling(); if (!c) return;
  if (/[ㄱ-ㆎ가-힣]/.test(t)) toast('자판을 영어로 바꾸세요.');
  const w = t.replace(/[^a-z]/gi, '');
  if (w.toLowerCase().startsWith(now.toLowerCase())) for (const ch of w.slice(now.length)) typeLetter(ch);
  else if (c.quiz) { let n = 0; while (n < w.length && n < now.length && w[n].toLowerCase() === now[n].toLowerCase()) n++; while ((spelling()?.used.length ?? 0) > n) eraseLetter(); for (const ch of w.slice(n)) typeLetter(ch); }
  const x = typed(); if (pad.value !== x) pad.value = x;
});
addEventListener('keydown', e => {
  if (e.key === 'Enter' && e.repeat) { e.preventDefault(); return; }   // 길게 눌러도 결과 화면을 건너뛰지 않게 합니다.
  if (e.ctrlKey || e.metaKey || e.altKey) return; const c = spelling(); if (!c) return;
  if (e.key === 'Enter') { if (e.target.tagName === 'BUTTON' || !c.quiz) return; e.preventDefault(); if (c.used.length === c.W.length) ACT.check(); else toast('알파벳을 모두 놓으세요.'); return; }
  if (e.target === pad) return;   // 화면 자판은 input 이벤트에서 처리합니다.
  if (e.key === 'Backspace') { e.preventDefault(); eraseLetter(); return; }
  if (e.repeat) return;
  /* 한글 자판 상태여도 글쇠 자리로 영어 알파벳을 알아냅니다. */
  const ch = /^[a-z]$/i.test(e.key) ? e.key : /^Key[A-Z]$/.test(e.code) ? e.code[3] : ''; if (ch) { e.preventDefault(); typeLetter(ch); }
});

const ACT = {
  pad() { padOn = !padOn; draw(); },
  start() { if (me === teacher) { me.run = null; me.rx = null; try { history.replaceState(null, '', location.pathname); } catch {} } me = null; tab.set(null); go('start'); }, open(v) { go('start', {m:v}); }, students() { go('students'); }, map() { go('map'); }, unit() { me.rx = null; go('unit', {u:view.u ?? 0}); }, study() { go('study', {u:view.u}); }, cert() { go('cert'); },
  del(v) { if (me !== teacher) return; if (view.del === v) { db.people = db.people.filter(p => p.id !== v); store(); go('students'); } else go('students', {del:v}); },
  isle(v) { v = +v; if (!UNITS[v].ready) toast(`${v + 1}단원은 아직 준비 중이에요.`); else if (v * 4 <= me.pos) go('unit', {u:v}); else toast(`${v}단원을 먼저 통과하세요.`); },
  play(v) { v = +v; if (v > me.pos || !UNITS[v >> 2]?.ready) return; if (v === me.pos) me.rv = null; me.rx = null; if (!me.run || me.run.g !== v) me.run = newRun(v); save(); go('quiz', {u:v >> 2}); },
  choose(v) { const r = me.run, q = r.qs[r.i]; if (r.done) return; q.ans = +v; answer(q.ans === q.k); },
  tile(v) { const r = me.run, q = r.qs[r.i]; if (r.done || q.picks.includes(+v)) return; q.picks.push(+v); save(); draw(); },
  unpick(v) { const r = me.run; if (r.done) return; r.qs[r.i].picks.splice(+v, 1); save(); draw(); },
  /* 놓은 조각의 글자를 견줍니다. 같은 알파벳이 두 번 나오면 어느 것을 먼저 눌러도 정답입니다. */
  check() { const r = me.run, q = r.qs[r.i], it = pool(r.g)[q.k], W = parts(r.g, it); if (r.done || q.picks.length < W.length) return; answer(q.picks.map(i => W[i]).join(glue(r.g)) === it.en); },
  next() { const r = me.run; if (!r || !r.done) return; if (r.i + 1 < COUNT) { r.i++; r.done = false; save(); draw(); } else finish(); },
  review() { go('review', {u:view.u}); },
  try() { rvw().step = 'try'; save(); draw(); },
  hint() { const v = rvw(); v.msg = ''; v.hint = 1; save(); draw(); },
  letter(x) { const v = rvw(), W = pool(v.g)[v.items[v.i]].en; x = +x; if (v.used.includes(x)) return; if (W[x] === W[v.n]) { v.used.push(x); v.n++; v.hint = 0; v.msg = ''; if (v.n === W.length) v.step = 'ok'; } else { v.hint = 1; v.msg = '다른 글자예요. 힌트를 보세요.'; } save(); draw(); },
  chunk(x) { const v = rvw(); if (+x === v.n) { v.n++; v.hint = 0; v.msg = ''; if (v.n === v.order.length) v.step = 'ok'; } else { v.hint = 1; v.msg = '순서가 달라요. 힌트를 보세요.'; } save(); draw(); },
  mean(x) { const v = rvw(), k = answerKo(v.g, pool(v.g)[v.items[v.i]]); if (x === k) v.step = 'ok'; else { v.wrong.push(x); v.hint = 1; v.msg = '다른 뜻이에요. 힌트를 보고 다시 고르세요.'; } save(); draw(); },
  rnext() { const v = rvw(); if (v.i + 1 < v.items.length) { v.i++; item(v); save(); draw(); } else { const g = v.g; me.rv === v ? me.rv = null : me.rx = null; save(); go('unit', {u:g >> 2}); if (g === me.pos) toast(`복습 끝! 이번에는 ${needN(me.att)}문제만 맞히면 통과해요.`); } }
};
const FORM = {
  new(f) { const name = f.nw.value.trim(); if (!name) return;
    if (bytes(name) > NAME) { go('start', {m:'new', err:'닉네임이 너무 길어요. 한글 4글자, 영문이나 숫자 8글자까지 쓸 수 있어요.'}); app.querySelector('#nw').value = name; return; }
    if (view.dup !== plain(name) && db.people.some(p => plain(p.name) === plain(name))) { go('start', {m:'new', dup:plain(name), err:'같은 닉네임이 이미 있어요. 내 기록이면 뒤로 가서 ‘이어서 하기’를 누르세요. 다른 사람이면 아래 버튼을 한 번 더 누르세요.'}); app.querySelector('#nw').value = name; return; }
    const p = {id:Date.now().toString(36), no:newNo(), name, pos:0, stars:{}, att:1, miss:null, rv:null, run:null}; db.people.push(p); enter(p); },
  resume(f) { const name = f.nm.value.trim(), c = f.cd.value, own = byPin(name, c); if (own) return enter(own);
    const got = readCode(name, c);
    if (!got) { go('start', {m:'resume', err:'닉네임이나 코드가 맞지 않아요. 다시 확인하세요. 코드를 잊었으면 선생님께 말씀드리세요. 다른 기기에서 했다면 긴 코드를 써야 해요.'}); app.querySelector('#nm').value = name; app.querySelector('#cd').value = c; return; }
    /* 이 기기에 기록이 있으면 더 앞선 진도로 엽니다. 별은 많은 쪽을 남깁니다. */
    let p = db.people.find(p => p.no === got.no && plain(p.name) === plain(name));
    if (!p) { p = {id:Date.now().toString(36), name, ...got, att:1, miss:null, rv:null, run:null}; db.people.push(p); }
    else { if (got.pos > p.pos) Object.assign(p, {pos:got.pos, att:1, miss:null, rv:null, run:null}); for (const g in got.stars) p.stars[g] = Math.max(p.stars[g] || 0, got.stars[g]); }
    enter(p); }
};
app.addEventListener('click', e => { const s = e.target.closest('[data-say]'); if (s) return say(s.dataset.say); const b = e.target.closest('[data-a]'); if (b && !b.disabled) { if (/^(tile|unpick|letter)$/.test(b.dataset.a)) padOn = false; ACT[b.dataset.a](b.dataset.v); } });
app.addEventListener('submit', e => { e.preventDefault(); FORM[e.target.dataset.f](e.target); });
/* 닉네임 길이 제한: 한글을 조합하는 동안에는 건드리지 않고, 글자가 완성되면 넘친 부분을 지웁니다. */
const fit = e => { if (e.target.id !== 'nw' || e.isComposing) return; let t = e.target.value; while (bytes(t) > NAME) t = [...t].slice(0, -1).join(''); if (t !== e.target.value) { e.target.value = t; toast('닉네임은 한글 4글자, 영문이나 숫자 8글자까지 쓸 수 있어요.'); } };
app.addEventListener('input', fit); app.addEventListener('compositionend', fit);
addEventListener('keydown', e => { if (e.repeat || e.ctrlKey || e.metaKey || e.altKey || e.target.tagName === 'INPUT') return; if (/^[1-4]$/.test(e.key)) { const b = app.querySelectorAll('.opt')[e.key - 1]; if (b && !b.disabled) b.click(); } });
function boot() { if (isT()) { me = teacher; go('map'); } else { me = null; const p = db.people.find(p => p.id === tab.get()); if (p) enter(p); else go('start'); } }
addEventListener('hashchange', boot);
boot();
}
