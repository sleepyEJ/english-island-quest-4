/* 단원 자료의 빠짐과 중복을 검사합니다. 실행: node src/check.js */
const fs = require('fs'); eval(fs.readFileSync(__dirname + '/data.js', 'utf8').replace('const UNITS', 'globalThis.UNITS'));
/* 지도서 633쪽 ‘신출 어휘 목록’. 게임에서 일부러 뺀 낱말은 SKIP에 적습니다. */
const NEW = [
  'afternoon, bag, evening, everyone, friend, meet, morning, name, new, night, to, we',
  'again, angry, happy, sad, sleepy, some, thirsty, tired, try, water',
  'careful, drink, eat, enter, house, kick, line, love, over, push, talk, welcome',
  'bad, badminton, baseball, basketball, busy, let, pass, play, sick, soccer, sound, tennis',
  'bread, cream, help, hot, ice, milk, much, noodles, salad, soup, want',
  'bed, box, bus, chair, desk, fan, know, table, under, where',
  'art, birthday, class, computer, cook, day, hike, lunch, party, today, wait',
  'car, case, comic, hundred, idea, skirt, take, thousand, toy, will',
  'bottle, brown, clean, find, gray, notebook, park, shoe, so, umbrella, watch',
  'breakfast, dinner, eleven, fun, movie, music, school, thirty, time, twelve, twenty',
  'cookie, draw, homework, make, picture, read, smell, sure',
  'cool, doctor, model, nurse, painter, pilot, teacher, uncle, writer'];
const SKIP = {0:['to'], 2:['over'], 3:['let'], 6:['hike'], 7:['will']};   // hike는 교과서에 나오는 꼴 hiking으로 넣었습니다.
let bad = 0; const e = (...a) => { bad++; console.log(...a); };
UNITS.forEach((u, i) => { if (!u.ready) return; const n = i + 1;
  if (!NEW[i]) e(n, '신출 어휘 목록 없음'); else NEW[i].split(', ').forEach(w => { if (!u.words.some(x => x.en === w) && !(SKIP[i] || []).includes(w)) e(n, '신출 누락', w); });
  for (const k of ['en', 'ko']) { if (new Set(u.words.map(w => w[k])).size !== u.words.length) e(n, '낱말 중복', k); if (new Set(u.sents.map(w => w[k])).size !== u.sents.length) e(n, '문장 중복', k); }
  u.words.forEach(w => { if (!w.exko) e(n, '예시 뜻 없음', w.en); if (!new RegExp('\\b' + w.en, 'i').test(w.ex)) e(n, '예시에 낱말 없음', w.en); if (w.sp && w.sp.replace(/·/g, '') !== w.en) e(n, '철자 묶음', w.en); });
  const p2 = u.words.filter(w => w.en.length > 2).length, p4 = u.sents.filter(s => s.en.split(' ').length > 2).length;
  if (Math.min(u.words.length, p2, u.sents.length, p4) < 10) e(n, '10문제가 안 됨', u.words.length, p2, u.sents.length, p4);
  u.sents.forEach(s => { if (s.ch.map(c => c.en).join(' ') !== s.en) e(n, '끊어 읽기', s.en); if (s.ch.filter(c => c.key).length !== 1) e(n, '핵심 묶음', s.en); if (!u.tips[s.tip]) e(n, '도움말', s.en); if (s.ch.some(c => !c.ko)) e(n, '묶음 뜻', s.en); });
  if (new Set(u.sents.flatMap(s => s.ch.filter(c => c.key).map(c => c.ko))).size < 4) e(n, '복습 보기 부족');
  console.log(`${n}단원 낱말 ${u.words.length}(철자 ${p2}) 문장 ${u.sents.length}(배열 ${p4})`); });
console.log('문제', bad); process.exit(bad ? 1 : 0);
