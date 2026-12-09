// Проверки контента новогоднего ивента: колода загадок, лента наград,
// наряды, товары и достижения. Запуск: node scripts/test-winter.mjs

import assert from 'node:assert/strict';
import { WINTER_EVENT } from '../src/data/events/winter.js';
import { eventItems } from '../src/data/events/index.js';
import { isValidWord } from '../src/data/words.js';
import { PET_DECORATIONS } from '../src/data/petDecorations.js';
import { getItem } from '../src/data/shopItems.js';
import { ACHIEVEMENTS, ACHIEVEMENT_CATEGORIES } from '../src/data/achievements.js';

let passed = 0;
const test = (name, fn) => {
  try { fn(); passed += 1; } catch (e) { console.error(`FAIL ${name}\n`, e.message); process.exitCode = 1; }
};
const R = WINTER_EVENT.riddles;

test('колода: не меньше 45 загадок, без повторов', () => {
  assert.ok(R.length >= 45, `загадок ${R.length}`);
  assert.equal(new Set(R.map((r) => r.word)).size, R.length);
});

test('слова: 4–6 строчных букв без ё, есть в словаре', () => {
  for (const { word } of R) {
    assert.match(word, /^[а-яё]{4,6}$/, word);
    assert.ok(!word.includes('ё'), `ё в ${word}`);
    assert.ok(isValidWord(word, word.length), `нет в словаре: ${word}`);
  }
});

test('загадки: до 80 знаков и без ответа внутри', () => {
  for (const { word, riddle } of R) {
    assert.ok(riddle.length <= 80, `${word}: ${riddle.length} знаков`);
    const norm = riddle.toLowerCase().replace(/ё/g, 'е');
    assert.ok(!norm.includes(word), `${word}: ответ в загадке`);
  }
});

test('без религии', () => {
  const bad = /рожд|христ|ангел|церк|молит|святк|колядк/;
  for (const { word, riddle } of R) assert.ok(!bad.test(`${word} ${riddle}`.toLowerCase()), word);
});

test('лента: предметы существуют, ивентовые и не продаются за монеты', () => {
  for (const s of eventItems(WINTER_EVENT)) {
    const d = PET_DECORATIONS.find((x) => x.id === s.ref);
    const it = getItem(s.ref);
    const item = d || it;
    assert.ok(item, `нет предмета ${s.ref}`);
    assert.equal(item.event, 'winter', s.ref);
    assert.ok(!item.price, `${s.ref} с ценой`);
  }
});

test('лента: каждый зимний наряд на ней есть', () => {
  const refs = new Set(eventItems(WINTER_EVENT).map((s) => s.ref));
  for (const d of PET_DECORATIONS.filter((x) => x.event === 'winter')) assert.ok(refs.has(d.id), d.id);
});

test('лента: ступени по возрастанию, последняя — главная', () => {
  const needs = WINTER_EVENT.track.map((s) => s.need);
  assert.deepEqual(needs, [6, 14, 24, 35, 47, 60, 74, 90]);
  assert.ok(WINTER_EVENT.track.at(-1).grand);
});

test('достижения: вкладка и пять зимних целей', () => {
  assert.ok(ACHIEVEMENT_CATEGORIES.some((c) => c.id === 'winter' && c.event === 'winter'));
  const ids = ACHIEVEMENTS.filter((a) => a.category === 'winter').map((a) => a.id).sort();
  assert.deepEqual(ids, ['w_first', 'w_ice', 'w_path', 'w_seer', 'w_solver']);
  const st = { winter: { solved: 15, firstTry: 1, iceWins: 3, earned: 90 } };
  for (const a of ACHIEVEMENTS.filter((x) => x.category === 'winter')) assert.ok(a.check(st), a.id);
  for (const a of ACHIEVEMENTS.filter((x) => x.category === 'winter')) assert.ok(!a.check({}), `${a.id} без прогресса`);
});

console.log(process.exitCode ? '✗ test-winter' : `✓ test-winter: ${passed} passed`);
