import { getPack } from './pack.js';

// Day #1 — the day the feature ships. From there, day N = days since the
// epoch + 1, so the numbering is global, deterministic, and starts at 1.

// The daily word MUST be identical for every player worldwide. Anchoring the
// "day" to each device's LOCAL calendar breaks that: Russia alone spans 11
// time zones, so at most UTC instants Kaliningrad and Kamchatka sit on
// different calendar dates and would see different words. We anchor to a
// single fixed zone — Moscow (UTC+3, no DST since 2014) — so the day (and the
// "played today?" key) flips at the same instant for everyone.

// Moscow calendar parts for an instant: shift the UTC epoch by +3h and read
// the UTC fields (avoids relying on the host's Intl timezone data).
function moscowParts(date = new Date()) {
  const shifted = new Date(date.getTime() + getPack().dayOffsetMs);
  return { y: shifted.getUTCFullYear(), m: shifted.getUTCMonth(), d: shifted.getUTCDate() };
}

// LCG-shuffle the dictionary once with a fixed seed so the visit order is
// stable across users + reproducible across reloads.
function lcgShuffle(arr, seed) {
  const out = [...arr];
  let s = seed >>> 0;
  for (let i = out.length - 1; i > 0; i--) {
    s = (s * 1664525 + 1013904223) >>> 0;
    const j = s % (i + 1);
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

// Порядок считаем один раз и не при импорте: пакет языка грузится позже.
// Английский порядок уже готов (en/daily.js), русский считается из списка.
let permuted = null;
let permutedOf = null;
function getPermuted() {
  const pack = getPack();
  if (permutedOf !== pack) {
    permuted = pack.dailyOrder || lcgShuffle(pack.dailyPool, 0xBE110A);
    permutedOf = pack;
  }
  return permuted;
}

// Moscow-calendar 'YYYY-MM-DD' for "have they played today?" comparisons.
// Same value for every player at any given instant.
export function getDailyKey(date = new Date()) {
  const { y, m, d } = moscowParts(date);
  return `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
}

// 1-based day number since EPOCH_ISO (both measured in Moscow days), clamped
// to ≥ 1. Global and identical for all players.
export function getDailyNumber(date = new Date()) {
  const dayMs = 86400000;
  const [ey, em, ed] = getPack().epoch.split('-').map(Number);
  const start = Date.UTC(ey, em - 1, ed);
  const { y, m, d } = moscowParts(date);
  const today = Date.UTC(y, m, d);
  return Math.max(1, Math.floor((today - start) / dayMs) + 1);
}

export function getDailyWord(date = new Date()) {
  const n = getDailyNumber(date);
  const order = getPermuted();
  return order[(n - 1) % order.length];
}

// День, которому принадлежит слово на доске. Вкладку могут не закрывать сутками:
// тогда на поле ещё вчерашнее слово, и номер с ключом нужны вчерашние, а не
// сегодняшние. Не нашли за неделю — считаем сегодняшним.
export function getDailyDateOf(word, now = new Date()) {
  for (let back = 0; back < 7; back++) {
    const date = new Date(now.getTime() - back * 86400000);
    if (getDailyWord(date) === word) return date;
  }
  return now;
}
