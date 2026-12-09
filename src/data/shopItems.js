import { isEmbedded } from '../lib/platform.js';

// Бонусы в VK и Яндексе вдвое дешевле: за победу выходит 4–5 монет, и за 120
// новичок до «Двойных монет» просто не дотягивался. На вебе цену держит сервер.
const boostPrice = (embedded, web) => (isEmbedded ? embedded : web);

// Catalog of in-game shop items.
// Each item has:
//   id        — stable identifier (saved to inventory)
//   category  — 'background' | 'cells' | 'boost'
//   name, desc, price
//   payload   — type-specific data
//
// Visual items (background, cells) become "active" when selected and stay
// owned forever once purchased. Boost items are consumables — spent on use.

export const SHOP_CATEGORIES = [
  { id: 'background', label: 'Фоны' },
  { id: 'cells', label: 'Стиль клеток' },
  { id: 'boost', label: 'Бонусы' }
];

// SVG patterns encoded as data URIs. Subtle, non-distracting. We escape
// just enough for the URL — `#` becomes `%23`, other ASCII passes.
const enc = (svg) =>
  `url("data:image/svg+xml;utf8,${svg.replace(/#/g, '%23').replace(/\n\s*/g, '')}")`;

// Tiny twinkling-star field — 1px–2px dots scattered on a 240×240 tile.
const STARS = enc(`<svg xmlns='http://www.w3.org/2000/svg' width='240' height='240'>
  <circle cx='20' cy='40' r='0.8' fill='#ffffff' opacity='0.85'/>
  <circle cx='80' cy='12' r='1.2' fill='#ffffff' opacity='0.7'/>
  <circle cx='150' cy='30' r='0.6' fill='#ffffff' opacity='0.6'/>
  <circle cx='200' cy='80' r='1' fill='#ffffff' opacity='0.85'/>
  <circle cx='60' cy='90' r='0.7' fill='#cfd6ff' opacity='0.7'/>
  <circle cx='115' cy='130' r='1.1' fill='#ffffff' opacity='0.7'/>
  <circle cx='40' cy='170' r='0.8' fill='#ffffff' opacity='0.8'/>
  <circle cx='185' cy='150' r='0.7' fill='#cfd6ff' opacity='0.65'/>
  <circle cx='220' cy='200' r='1' fill='#ffffff' opacity='0.85'/>
  <circle cx='95' cy='215' r='0.7' fill='#ffffff' opacity='0.7'/>
  <circle cx='160' cy='195' r='0.5' fill='#cfd6ff' opacity='0.6'/>
  <circle cx='10' cy='115' r='0.6' fill='#ffffff' opacity='0.55'/>
</svg>`);

// Soft horizontal wave lines — for the ocean.
const WAVES = enc(`<svg xmlns='http://www.w3.org/2000/svg' width='280' height='140'>
  <path d='M0 40 Q70 20 140 40 T280 40' fill='none' stroke='#aee0ee' stroke-width='1' opacity='0.18'/>
  <path d='M0 80 Q70 60 140 80 T280 80' fill='none' stroke='#aee0ee' stroke-width='1' opacity='0.14'/>
  <path d='M0 120 Q70 100 140 120 T280 120' fill='none' stroke='#aee0ee' stroke-width='1' opacity='0.18'/>
</svg>`);

// Pine-tree silhouettes in a small repeating tile — works equally in
// a 78×N preview card and across a full viewport.
const PINES = enc(`<svg xmlns='http://www.w3.org/2000/svg' width='120' height='90'>
  <g fill='#0a1a12' opacity='0.55'>
    <polygon points='10,90 22,55 34,90'/>
    <polygon points='34,90 50,42 66,90'/>
    <polygon points='62,90 78,60 94,90'/>
    <polygon points='90,90 106,50 120,80 120,90'/>
  </g>
</svg>`);

// Falling petals — pink rose pattern.
const PETALS = enc(`<svg xmlns='http://www.w3.org/2000/svg' width='260' height='260'>
  <g fill='#ffb8d0' opacity='0.22'>
    <ellipse cx='40' cy='30' rx='5' ry='3' transform='rotate(20 40 30)'/>
    <ellipse cx='120' cy='80' rx='6' ry='3.5' transform='rotate(-15 120 80)'/>
    <ellipse cx='200' cy='40' rx='5' ry='3' transform='rotate(35 200 40)'/>
    <ellipse cx='60' cy='150' rx='5' ry='3' transform='rotate(50 60 150)'/>
    <ellipse cx='180' cy='180' rx='6' ry='3.5' transform='rotate(-25 180 180)'/>
    <ellipse cx='100' cy='220' rx='5' ry='3' transform='rotate(10 100 220)'/>
    <ellipse cx='230' cy='235' rx='5' ry='3' transform='rotate(40 230 235)'/>
  </g>
</svg>`);

// Subtle paper grain noise — works as a top layer over any base.
const GRAIN = enc(`<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'>
  <filter id='n'>
    <feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/>
    <feColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.08 0'/>
  </filter>
  <rect width='100%' height='100%' filter='url(#n)'/>
</svg>`);

// Faceted "diamond" pattern — premium feel.
const DIAMONDS = enc(`<svg xmlns='http://www.w3.org/2000/svg' width='80' height='80'>
  <path d='M40 4 L76 40 L40 76 L4 40 Z' fill='none' stroke='#b388ff' stroke-width='0.8' opacity='0.18'/>
  <path d='M40 22 L58 40 L40 58 L22 40 Z' fill='none' stroke='#b388ff' stroke-width='0.6' opacity='0.12'/>
</svg>`);

// ---- Summer patterns (light themes) ----

// Fluffy summer clouds — soft white blobs on tile.
const CLOUDS = enc(`<svg xmlns='http://www.w3.org/2000/svg' width='240' height='160'>
  <g fill='#ffffff' opacity='0.7'>
    <ellipse cx='40' cy='40' rx='28' ry='12'/>
    <ellipse cx='60' cy='34' rx='18' ry='10'/>
    <ellipse cx='150' cy='80' rx='34' ry='14'/>
    <ellipse cx='175' cy='72' rx='20' ry='11'/>
    <ellipse cx='90' cy='120' rx='26' ry='11'/>
    <ellipse cx='200' cy='128' rx='22' ry='10'/>
  </g>
</svg>`);

// Ягоды — настоящие: малина и ежевика костяшками, черника с чашечкой,
// вишня парой на черешке. Мельче прежних и разнесены по краям плитки:
// крупные кружки в центре закрывались доской и рябили.
const BERRIES = enc(`<svg xmlns='http://www.w3.org/2000/svg' width='260' height='260'>
  <defs>
    <radialGradient id='braspberry' cx='34%' cy='28%' r='78%'>
      <stop offset='0%' stop-color='#ff9fae'/>
      <stop offset='55%' stop-color='#e2455e'/>
      <stop offset='100%' stop-color='#9d1030'/>
    </radialGradient>
    <radialGradient id='bblack' cx='34%' cy='28%' r='78%'>
      <stop offset='0%' stop-color='#8d6ba8'/>
      <stop offset='55%' stop-color='#432a63'/>
      <stop offset='100%' stop-color='#1b0f2c'/>
    </radialGradient>
    <radialGradient id='bblue' cx='34%' cy='26%' r='80%'>
      <stop offset='0%' stop-color='#8fa6e8'/>
      <stop offset='55%' stop-color='#3f56b4'/>
      <stop offset='100%' stop-color='#141c56'/>
    </radialGradient>
    <radialGradient id='bcherry' cx='32%' cy='26%' r='78%'>
      <stop offset='0%' stop-color='#ff8a86'/>
      <stop offset='55%' stop-color='#d61f38'/>
      <stop offset='100%' stop-color='#7c0716'/>
    </radialGradient>
    <linearGradient id='bleaf' x1='0' y1='0' x2='1' y2='1'>
      <stop offset='0%' stop-color='#8ed489'/>
      <stop offset='100%' stop-color='#2d7a3a'/>
    </linearGradient>
  </defs>
  <g opacity='0.85'>
    <g transform='translate(26 44) scale(0.9) rotate(-6)'><g><path d='M0 -12 C -3 -20 -10 -25 -19 -25 C -18 -16 -10 -11 0 -12 Z' fill='url(%23bleaf)'/><path d='M-2 -13 C -7 -17 -13 -21 -18 -23' stroke='#1f5c2b' stroke-opacity='0.45' stroke-width='0.8' fill='none'/><circle cx='-9' cy='-3' r='4.6' fill='url(%23braspberry)' stroke='#7d0f22' stroke-opacity='0.35' stroke-width='0.5'/><circle cx='0' cy='-5' r='4.8' fill='url(%23braspberry)' stroke='#7d0f22' stroke-opacity='0.35' stroke-width='0.5'/><circle cx='9' cy='-3' r='4.6' fill='url(%23braspberry)' stroke='#7d0f22' stroke-opacity='0.35' stroke-width='0.5'/><circle cx='-13' cy='4' r='4.4' fill='url(%23braspberry)' stroke='#7d0f22' stroke-opacity='0.35' stroke-width='0.5'/><circle cx='-4.5' cy='3' r='5' fill='url(%23braspberry)' stroke='#7d0f22' stroke-opacity='0.35' stroke-width='0.5'/><circle cx='4.5' cy='3' r='5' fill='url(%23braspberry)' stroke='#7d0f22' stroke-opacity='0.35' stroke-width='0.5'/><circle cx='13' cy='4' r='4.4' fill='url(%23braspberry)' stroke='#7d0f22' stroke-opacity='0.35' stroke-width='0.5'/><circle cx='-8' cy='10' r='4.3' fill='url(%23braspberry)' stroke='#7d0f22' stroke-opacity='0.35' stroke-width='0.5'/><circle cx='0' cy='11' r='4.6' fill='url(%23braspberry)' stroke='#7d0f22' stroke-opacity='0.35' stroke-width='0.5'/><circle cx='8' cy='10' r='4.3' fill='url(%23braspberry)' stroke='#7d0f22' stroke-opacity='0.35' stroke-width='0.5'/><circle cx='-3' cy='17' r='4' fill='url(%23braspberry)' stroke='#7d0f22' stroke-opacity='0.35' stroke-width='0.5'/><circle cx='4' cy='17' r='4' fill='url(%23braspberry)' stroke='#7d0f22' stroke-opacity='0.35' stroke-width='0.5'/><ellipse cx='-5' cy='-1' rx='5' ry='3' transform='rotate(-25 -5 -1)' fill='#ffffff' opacity='0.35'/></g></g>
    <g transform='translate(232 28) scale(0.95) rotate(0)'><g>
    <circle cx='0' cy='0' r='13' fill='url(%23bblue)'/>
    <circle cx='0' cy='0' r='12.6' fill='none' stroke='#141a5e' stroke-opacity='0.4' stroke-width='0.9'/>
    <path d='M0 -13 l3 4 4.5 -1.5 -2 4.3 3 3.6 -4.7 0.6 -1.6 4.5 -2.2 -4.2 -4.8 0 2.6 -4 -2.6 -4 4.8 0.3 Z' transform='translate(0 -1) scale(0.62)' fill='#2b3a86' opacity='0.75'/>
    <ellipse cx='-4.5' cy='-5' rx='4.4' ry='2.8' transform='rotate(-28 -4.5 -5)' fill='#ffffff' opacity='0.34'/>
    <ellipse cx='3' cy='6' rx='6' ry='3.4' fill='#ffffff' opacity='0.07'/>
  </g></g>
    <g transform='translate(206 120) scale(0.85) rotate(4)'><g>
    <path d='M-7 -6 C -6 -16 2 -22 9 -24' stroke='#5c8a3a' stroke-width='1.6' fill='none' stroke-linecap='round'/>
    <path d='M7 -5 C 8 -14 10 -20 10 -24' stroke='#5c8a3a' stroke-width='1.6' fill='none' stroke-linecap='round'/>
    <path d='M9 -24 C 4 -30 -4 -31 -11 -28 C -6 -22 1 -21 9 -24 Z' fill='url(%23bleaf)'/>
    <circle cx='-7' cy='2' r='9' fill='url(%23bcherry)'/>
    <circle cx='8' cy='4' r='8' fill='url(%23bcherry)'/>
    <ellipse cx='-10' cy='-1.5' rx='3.4' ry='2.2' transform='rotate(-30 -10 -1.5)' fill='#ffffff' opacity='0.4'/>
    <ellipse cx='5.5' cy='1' rx='2.8' ry='1.8' transform='rotate(-30 5.5 1)' fill='#ffffff' opacity='0.34'/>
  </g></g>
    <g transform='translate(44 152) scale(0.85) rotate(8)'><g><path d='M0 -12 C -3 -20 -10 -25 -19 -25 C -18 -16 -10 -11 0 -12 Z' fill='url(%23bleaf)'/><path d='M-2 -13 C -7 -17 -13 -21 -18 -23' stroke='#1f5c2b' stroke-opacity='0.45' stroke-width='0.8' fill='none'/><circle cx='-9' cy='-3' r='4.6' fill='url(%23bblack)' stroke='#1d0f28' stroke-opacity='0.35' stroke-width='0.5'/><circle cx='0' cy='-5' r='4.8' fill='url(%23bblack)' stroke='#1d0f28' stroke-opacity='0.35' stroke-width='0.5'/><circle cx='9' cy='-3' r='4.6' fill='url(%23bblack)' stroke='#1d0f28' stroke-opacity='0.35' stroke-width='0.5'/><circle cx='-13' cy='4' r='4.4' fill='url(%23bblack)' stroke='#1d0f28' stroke-opacity='0.35' stroke-width='0.5'/><circle cx='-4.5' cy='3' r='5' fill='url(%23bblack)' stroke='#1d0f28' stroke-opacity='0.35' stroke-width='0.5'/><circle cx='4.5' cy='3' r='5' fill='url(%23bblack)' stroke='#1d0f28' stroke-opacity='0.35' stroke-width='0.5'/><circle cx='13' cy='4' r='4.4' fill='url(%23bblack)' stroke='#1d0f28' stroke-opacity='0.35' stroke-width='0.5'/><circle cx='-8' cy='10' r='4.3' fill='url(%23bblack)' stroke='#1d0f28' stroke-opacity='0.35' stroke-width='0.5'/><circle cx='0' cy='11' r='4.6' fill='url(%23bblack)' stroke='#1d0f28' stroke-opacity='0.35' stroke-width='0.5'/><circle cx='8' cy='10' r='4.3' fill='url(%23bblack)' stroke='#1d0f28' stroke-opacity='0.35' stroke-width='0.5'/><circle cx='-3' cy='17' r='4' fill='url(%23bblack)' stroke='#1d0f28' stroke-opacity='0.35' stroke-width='0.5'/><circle cx='4' cy='17' r='4' fill='url(%23bblack)' stroke='#1d0f28' stroke-opacity='0.35' stroke-width='0.5'/><ellipse cx='-5' cy='-1' rx='5' ry='3' transform='rotate(-25 -5 -1)' fill='#ffffff' opacity='0.26'/></g></g>
    <g transform='translate(120 214) scale(0.8) rotate(0)'><g>
    <circle cx='0' cy='0' r='13' fill='url(%23bblue)'/>
    <circle cx='0' cy='0' r='12.6' fill='none' stroke='#141a5e' stroke-opacity='0.4' stroke-width='0.9'/>
    <path d='M0 -13 l3 4 4.5 -1.5 -2 4.3 3 3.6 -4.7 0.6 -1.6 4.5 -2.2 -4.2 -4.8 0 2.6 -4 -2.6 -4 4.8 0.3 Z' transform='translate(0 -1) scale(0.62)' fill='#2b3a86' opacity='0.75'/>
    <ellipse cx='-4.5' cy='-5' rx='4.4' ry='2.8' transform='rotate(-28 -4.5 -5)' fill='#ffffff' opacity='0.34'/>
    <ellipse cx='3' cy='6' rx='6' ry='3.4' fill='#ffffff' opacity='0.07'/>
  </g></g>
    <g transform='translate(244 214) scale(0.75) rotate(10)'><g><path d='M0 -12 C -3 -20 -10 -25 -19 -25 C -18 -16 -10 -11 0 -12 Z' fill='url(%23bleaf)'/><path d='M-2 -13 C -7 -17 -13 -21 -18 -23' stroke='#1f5c2b' stroke-opacity='0.45' stroke-width='0.8' fill='none'/><circle cx='-9' cy='-3' r='4.6' fill='url(%23braspberry)' stroke='#7d0f22' stroke-opacity='0.35' stroke-width='0.5'/><circle cx='0' cy='-5' r='4.8' fill='url(%23braspberry)' stroke='#7d0f22' stroke-opacity='0.35' stroke-width='0.5'/><circle cx='9' cy='-3' r='4.6' fill='url(%23braspberry)' stroke='#7d0f22' stroke-opacity='0.35' stroke-width='0.5'/><circle cx='-13' cy='4' r='4.4' fill='url(%23braspberry)' stroke='#7d0f22' stroke-opacity='0.35' stroke-width='0.5'/><circle cx='-4.5' cy='3' r='5' fill='url(%23braspberry)' stroke='#7d0f22' stroke-opacity='0.35' stroke-width='0.5'/><circle cx='4.5' cy='3' r='5' fill='url(%23braspberry)' stroke='#7d0f22' stroke-opacity='0.35' stroke-width='0.5'/><circle cx='13' cy='4' r='4.4' fill='url(%23braspberry)' stroke='#7d0f22' stroke-opacity='0.35' stroke-width='0.5'/><circle cx='-8' cy='10' r='4.3' fill='url(%23braspberry)' stroke='#7d0f22' stroke-opacity='0.35' stroke-width='0.5'/><circle cx='0' cy='11' r='4.6' fill='url(%23braspberry)' stroke='#7d0f22' stroke-opacity='0.35' stroke-width='0.5'/><circle cx='8' cy='10' r='4.3' fill='url(%23braspberry)' stroke='#7d0f22' stroke-opacity='0.35' stroke-width='0.5'/><circle cx='-3' cy='17' r='4' fill='url(%23braspberry)' stroke='#7d0f22' stroke-opacity='0.35' stroke-width='0.5'/><circle cx='4' cy='17' r='4' fill='url(%23braspberry)' stroke='#7d0f22' stroke-opacity='0.35' stroke-width='0.5'/><ellipse cx='-5' cy='-1' rx='5' ry='3' transform='rotate(-25 -5 -1)' fill='#ffffff' opacity='0.35'/></g></g>
    <g transform='translate(74 246) scale(0.7) rotate(-8)'><g>
    <path d='M-7 -6 C -6 -16 2 -22 9 -24' stroke='#5c8a3a' stroke-width='1.6' fill='none' stroke-linecap='round'/>
    <path d='M7 -5 C 8 -14 10 -20 10 -24' stroke='#5c8a3a' stroke-width='1.6' fill='none' stroke-linecap='round'/>
    <path d='M9 -24 C 4 -30 -4 -31 -11 -28 C -6 -22 1 -21 9 -24 Z' fill='url(%23bleaf)'/>
    <circle cx='-7' cy='2' r='9' fill='url(%23bcherry)'/>
    <circle cx='8' cy='4' r='8' fill='url(%23bcherry)'/>
    <ellipse cx='-10' cy='-1.5' rx='3.4' ry='2.2' transform='rotate(-30 -10 -1.5)' fill='#ffffff' opacity='0.4'/>
    <ellipse cx='5.5' cy='1' rx='2.8' ry='1.8' transform='rotate(-30 5.5 1)' fill='#ffffff' opacity='0.34'/>
  </g></g>
  </g>
</svg>`);

// Daisies on a meadow — small white-yellow flowers.
const MEADOW = enc(`<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220'>
  <g>
    <g transform='translate(40,50)'>
      <circle r='3' fill='#f7c948'/>
      <g fill='#ffffff' opacity='0.85'>
        <ellipse rx='2' ry='5' transform='rotate(0)'    cy='-5'/>
        <ellipse rx='2' ry='5' transform='rotate(60)'   cy='-5'/>
        <ellipse rx='2' ry='5' transform='rotate(120)'  cy='-5'/>
        <ellipse rx='2' ry='5' transform='rotate(180)'  cy='-5'/>
        <ellipse rx='2' ry='5' transform='rotate(240)'  cy='-5'/>
        <ellipse rx='2' ry='5' transform='rotate(300)'  cy='-5'/>
      </g>
    </g>
    <g transform='translate(140,90)'>
      <circle r='3' fill='#f7c948'/>
      <g fill='#ffffff' opacity='0.85'>
        <ellipse rx='2' ry='5' cy='-5'/>
        <ellipse rx='2' ry='5' transform='rotate(60)'   cy='-5'/>
        <ellipse rx='2' ry='5' transform='rotate(120)'  cy='-5'/>
        <ellipse rx='2' ry='5' transform='rotate(180)'  cy='-5'/>
        <ellipse rx='2' ry='5' transform='rotate(240)'  cy='-5'/>
        <ellipse rx='2' ry='5' transform='rotate(300)'  cy='-5'/>
      </g>
    </g>
    <g transform='translate(80,160)'>
      <circle r='3' fill='#f7c948'/>
      <g fill='#ffffff' opacity='0.85'>
        <ellipse rx='2' ry='5' cy='-5'/>
        <ellipse rx='2' ry='5' transform='rotate(60)'   cy='-5'/>
        <ellipse rx='2' ry='5' transform='rotate(120)'  cy='-5'/>
        <ellipse rx='2' ry='5' transform='rotate(180)'  cy='-5'/>
        <ellipse rx='2' ry='5' transform='rotate(240)'  cy='-5'/>
        <ellipse rx='2' ry='5' transform='rotate(300)'  cy='-5'/>
      </g>
    </g>
    <g transform='translate(180,180)'>
      <circle r='3' fill='#f7c948'/>
      <g fill='#ffffff' opacity='0.85'>
        <ellipse rx='2' ry='5' cy='-5'/>
        <ellipse rx='2' ry='5' transform='rotate(60)'   cy='-5'/>
        <ellipse rx='2' ry='5' transform='rotate(120)'  cy='-5'/>
        <ellipse rx='2' ry='5' transform='rotate(180)'  cy='-5'/>
        <ellipse rx='2' ry='5' transform='rotate(240)'  cy='-5'/>
        <ellipse rx='2' ry='5' transform='rotate(300)'  cy='-5'/>
      </g>
    </g>
  </g>
</svg>`);

// Клён обведён своим же цветом со скруглением стыков (stroke на <use> —
// оттуда же и заливка): острые лучи контура превращаются в мягкие лопасти,
// силуэт читается листом, а не звездой.
//
// Комментарии внутри самого SVG не пишем: enc() склеивает строки в одну, и
// разметка ломается — заметки только здесь, снаружи шаблона.
//
// Осенний листопад. Один набор форм (клён, дуб, жёлудь, гроздь рябины) на два
// фона: светлый «золотая осень» и тёмный «ночной листопад» — отличаются только
// палитрой. Формы лежат в defs и раскладываются через <use>, поэтому тайл
// остаётся компактным. Элементы, выходящие за край, продублированы на
// противоположной стороне — так плитка стыкуется без видимого шва.
const autumnTile = (c) => enc(`<svg xmlns='http://www.w3.org/2000/svg' width='340' height='340'>
  <defs>
    <linearGradient id='amaple' x1='0' y1='0' x2='0' y2='1'>
      <stop offset='0' stop-color='${c.maple0}'/><stop offset='1' stop-color='${c.maple1}'/>
    </linearGradient>
    <linearGradient id='aoak' x1='0' y1='0' x2='1' y2='1'>
      <stop offset='0' stop-color='${c.oak0}'/><stop offset='1' stop-color='${c.oak1}'/>
    </linearGradient>
    <linearGradient id='agold' x1='0' y1='0' x2='0' y2='1'>
      <stop offset='0' stop-color='${c.gold0}'/><stop offset='1' stop-color='${c.gold1}'/>
    </linearGradient>
    <linearGradient id='anut' x1='0' y1='0' x2='0' y2='1'>
      <stop offset='0' stop-color='${c.nut0}'/><stop offset='1' stop-color='${c.nut1}'/>
    </linearGradient>
    <g id='maple'>
      <path stroke-width='3' stroke-linejoin='round' d='M0 -32 L5 -20 L9 -23 L7 -15 L10 -12 L20 -19 L26 -16 L21 -7 L13 -2 L24 4 L30 10 L20 11 L10 12 L7 19 L2 22 L-2 22 L-7 19 L-10 12 L-20 11 L-30 10 L-24 4 L-13 -2 L-21 -7 L-26 -16 L-20 -19 L-10 -12 L-7 -15 L-9 -23 L-5 -20 Z'/>
      <g stroke='${c.vein}' stroke-width='0.8' fill='none' opacity='0.5' stroke-linecap='round'>
        <path d='M0 20 L0 -28'/><path d='M0 2 L23 -14'/><path d='M0 2 L-23 -14'/>
        <path d='M0 11 L26 9'/><path d='M0 11 L-26 9'/>
      </g>
      <path d='M0 22 L0 32' stroke='${c.stem}' stroke-width='2' stroke-linecap='round'/>
    </g>
    <g id='oak'>
      <path d='M0 -26 C6 -22 8 -18 6 -14 C12 -14 16 -11 14 -6 C20 -5 22 -1 18 3 C23 6 22 11 16 12 C18 18 14 22 8 20 C8 26 3 29 0 30 C-3 29 -8 26 -8 20 C-14 22 -18 18 -16 12 C-22 11 -23 6 -18 3 C-22 -1 -20 -5 -14 -6 C-16 -11 -12 -14 -6 -14 C-8 -18 -6 -22 0 -26 Z'/>
      <g stroke='${c.vein}' stroke-width='0.7' fill='none' opacity='0.5'>
        <path d='M0 28 L0 -22'/><path d='M0 -6 L10 -10'/><path d='M0 -6 L-10 -10'/>
        <path d='M0 6 L13 2'/><path d='M0 6 L-13 2'/><path d='M0 17 L9 15'/><path d='M0 17 L-9 15'/>
      </g>
      <path d='M0 28 L0 34' stroke='${c.stem}' stroke-width='2' stroke-linecap='round'/>
    </g>
    <g id='acorn'>
      <path d='M-9 -2 C-9 10 -5 18 0 18 C5 18 9 10 9 -2 Z' fill='url(#anut)'/>
      <path d='M-11 -3 C-11 -10 -6 -14 0 -14 C6 -14 11 -10 11 -3 Z' fill='${c.cap}'/>
      <g stroke='${c.capLine}' stroke-width='0.8' opacity='0.7'>
        <path d='M-8 -4 L-6 -12'/><path d='M-3 -4 L-2 -13'/><path d='M3 -4 L2 -13'/><path d='M8 -4 L6 -12'/>
      </g>
      <path d='M0 -14 L0 -20' stroke='${c.stem}' stroke-width='2' stroke-linecap='round'/>
      <ellipse cx='-3' cy='6' rx='2' ry='5' fill='#ffffff' opacity='0.16'/>
    </g>
    <g id='rowan'>
      <g stroke='${c.stem}' stroke-width='1.2' fill='none' opacity='0.8'>
        <path d='M0 -14 L-8 -2'/><path d='M0 -14 L0 -3'/><path d='M0 -14 L8 -2'/>
        <path d='M0 -14 L-5 6'/><path d='M0 -14 L5 6'/>
      </g>
      <g fill='${c.berry}'>
        <circle cx='-8' cy='2' r='4'/><circle cx='0' cy='1' r='4.5'/><circle cx='8' cy='2' r='4'/>
        <circle cx='-5' cy='10' r='4'/><circle cx='5' cy='10' r='4'/>
      </g>
      <g fill='#ffffff' opacity='0.35'>
        <circle cx='-9' cy='1' r='1.1'/><circle cx='-1' cy='-0.4' r='1.3'/><circle cx='7' cy='1' r='1.1'/>
        <circle cx='-6' cy='9' r='1.1'/><circle cx='4' cy='9' r='1.1'/>
      </g>
    </g>
  </defs>
  <g opacity='${c.alpha}'>
    <use href='#maple' fill='url(#amaple)' stroke='url(#amaple)' transform='translate(58,62) rotate(-18) scale(1.15)'/>
    <use href='#oak'   fill='url(#aoak)'   transform='translate(236,48) rotate(24) scale(1.05)'/>
    <use href='#acorn'                     transform='translate(150,132) rotate(-10) scale(1.1)'/>
    <use href='#maple' fill='url(#agold)' stroke='url(#agold)'  transform='translate(286,168) rotate(35) scale(0.85)'/>
    <use href='#rowan'                     transform='translate(52,186) rotate(8) scale(1.05)'/>
    <use href='#oak'   fill='url(#agold)'  transform='translate(160,252) rotate(-32) scale(0.9)'/>
    <use href='#maple' fill='url(#amaple)' stroke='url(#amaple)' transform='translate(292,296) rotate(12) scale(0.95)'/>
    <use href='#acorn'                     transform='translate(214,196) rotate(28) scale(0.75)'/>
    <use href='#oak'   fill='url(#aoak)'   transform='translate(36,300) rotate(18) scale(0.8)'/>
    <use href='#maple' fill='url(#agold)' stroke='url(#agold)'  transform='translate(120,20) rotate(-46) scale(0.6)'/>
    <use href='#maple' fill='url(#agold)' stroke='url(#agold)'  transform='translate(120,360) rotate(-46) scale(0.6)'/>
    <use href='#oak'   fill='url(#aoak)'   transform='translate(-6,140) rotate(-8) scale(0.8)'/>
    <use href='#oak'   fill='url(#aoak)'   transform='translate(334,140) rotate(-8) scale(0.8)'/>
  </g>
</svg>`);

const AUTUMN_LIGHT = autumnTile({
  maple0: '#e2622c', maple1: '#b8341f',
  oak0: '#d99039', oak1: '#a9631a',
  gold0: '#f2b731', gold1: '#cf8c14',
  nut0: '#c08a52', nut1: '#8d5a2b',
  cap: '#7a4b26', capLine: '#5d381b',
  berry: '#cf3a2f', stem: '#7d4f24', vein: '#7a3a18',
  alpha: '0.5'
});

const AUTUMN_DARK = autumnTile({
  maple0: '#b8482a', maple1: '#7d2a19',
  oak0: '#a86f26', oak1: '#6f4413',
  gold0: '#c9922e', gold1: '#8a6014',
  nut0: '#8a6039', nut1: '#5a3a1c',
  cap: '#4e3018', capLine: '#3a2210',
  berry: '#a02a24', stem: '#5c3a1a', vein: '#4a2410',
  alpha: '0.62'
});

// Хэллоуин 2026 («Ночь тыкв»). Тёмный фон — тыквы-фонари, летучие мыши и
// искры под луной. Формы в defs,
// раскладка через <use>, как у осенних фонов. Всё держится у краёв и в
// углах плитки — центр закрывает поле, там пусто.
const hwTile = (c) => enc(`<svg xmlns='http://www.w3.org/2000/svg' width='340' height='340'>
  <defs>
    <radialGradient id='hpk' cx='0.38' cy='0.32' r='0.75'>
      <stop offset='0' stop-color='${c.pk0}'/><stop offset='0.6' stop-color='${c.pk1}'/><stop offset='1' stop-color='${c.pk2}'/>
    </radialGradient>
    <g id='pk'>
      <ellipse cx='-11' cy='2' rx='13' ry='16' fill='url(#hpk)'/>
      <ellipse cx='11' cy='2' rx='13' ry='16' fill='url(#hpk)'/>
      <ellipse cx='0' cy='1' rx='12' ry='17.5' fill='url(#hpk)'/>
      <g stroke='${c.rib}' stroke-width='1' fill='none' opacity='0.55'>
        <path d='M-6 -14 Q-10 2 -6 17'/><path d='M6 -14 Q10 2 6 17'/>
      </g>
      <path d='M-1 -16 Q0 -23 5 -25' stroke='${c.stem}' stroke-width='3.5' fill='none' stroke-linecap='round'/>
      <g fill='${c.face}'>
        <path d='M-9 -4 L-3 -4 L-6 -10 Z'/><path d='M3 -4 L9 -4 L6 -10 Z'/>
        <path d='M-10 4 L-6 8 L-3 5 L0 9 L3 5 L6 8 L10 4 Q0 15 -10 4 Z'/>
      </g>
    </g>
    <path id='bat' d='M0 -2 L3 -7 L4 -2 C8 -6 15 -9 24 -6 C20 -3 20 1 21 4 C17 2 14 3 12 6 C10 3 7 3 5 6 C3 8 1 9 0 9 C-1 9 -3 8 -5 6 C-7 3 -10 3 -12 6 C-14 3 -17 2 -21 4 C-20 1 -20 -3 -24 -6 C-15 -9 -8 -6 -4 -2 L-3 -7 Z'/>
    <path id='sp' d='M0 -6 L1.5 -1.5 L6 0 L1.5 1.5 L0 6 L-1.5 1.5 L-6 0 L-1.5 -1.5 Z'/>
  </defs>
  <g opacity='${c.alpha}'>
    <use href='#pk' transform='translate(62 262) scale(1.1) rotate(-6)'/>
    <use href='#pk' transform='translate(262 92) scale(0.72) rotate(8)'/>
    <use href='#pk' transform='translate(292 300) scale(0.56) rotate(-4)'/>
    <g fill='${c.bat}'>
      <use href='#bat' transform='translate(70 66) scale(0.9) rotate(-10)'/>
      <use href='#bat' transform='translate(176 176) scale(0.7) rotate(6)'/>
      <use href='#bat' transform='translate(300 206) scale(0.6) rotate(14)'/>
    </g>
    <g fill='${c.spark}'>
      <use href='#sp' transform='translate(146 40)'/>
      <use href='#sp' transform='translate(222 262) scale(0.8)'/>
      <use href='#sp' transform='translate(26 160) scale(0.7)'/>
      <use href='#sp' transform='translate(320 28) scale(0.6)'/>
      <use href='#sp' transform='translate(160 318) scale(0.9)'/>
      <circle cx='108' cy='126' r='1.4'/><circle cx='246' cy='160' r='1.2'/>
      <circle cx='36' cy='318' r='1.2'/><circle cx='318' cy='120' r='1.4'/>
    </g>
  </g>
</svg>`);

const HW_DARK = hwTile({
  pk0: '#ffb35c', pk1: '#e8741c', pk2: '#9c3f0a',
  rib: '#7a3005', stem: '#4a6a2a', face: '#ffe08a',
  bat: '#4a2f78', spark: '#ffd98a', alpha: '0.6'
});

// Светлый — другая картина, а не перекрашенная ночь: туманные сиреневые
// сумерки над тыквенной грядкой. Тыквы-фонари с вырезанными лицами на плетях,
// паутина с паучком, голая ветка с вороном, маленькое привидение, редкие
// листья. Всё у краёв плитки, центр пустой.
const HW_FIELD = enc(`<svg xmlns='http://www.w3.org/2000/svg' width='340' height='340'>
  <defs>
    <radialGradient id='fglow' cx='0.5' cy='0.6' r='0.7'>
      <stop offset='0' stop-color='#fff6c8'/><stop offset='1' stop-color='#ffb340'/>
    </radialGradient>
    <radialGradient id='fsp' cx='0.35' cy='0.3' r='0.8'>
      <stop offset='0' stop-color='#7d6f96'/><stop offset='0.55' stop-color='#3e3352'/><stop offset='1' stop-color='#221b30'/>
    </radialGradient>
    <radialGradient id='fpk' cx='0.36' cy='0.3' r='0.78'>
      <stop offset='0' stop-color='#ffc27a'/><stop offset='0.6' stop-color='#ee7c24'/><stop offset='1' stop-color='#b44a14'/>
    </radialGradient>
    <g id='fp'>
      <ellipse cx='-12' cy='2' rx='13' ry='15' fill='url(#fpk)'/>
      <ellipse cx='12' cy='2' rx='13' ry='15' fill='url(#fpk)'/>
      <ellipse cx='0' cy='1' rx='12' ry='16.5' fill='url(#fpk)'/>
      <g stroke='#a3461a' stroke-width='1.1' fill='none' opacity='0.5'>
        <path d='M-6 -13 Q-10 2 -6 16'/><path d='M6 -13 Q10 2 6 16'/>
      </g>
      <path d='M-1 -15 Q0 -22 5 -24' stroke='#556b2f' stroke-width='3.6' fill='none' stroke-linecap='round'/>
      <g fill='url(#fglow)' stroke='#6b2a0c' stroke-width='1.1' stroke-linejoin='round'>
        <path d='M-10.5 -2 L-7.2 -10 Q-6.5 -11 -5.8 -10 L-2.5 -2 Q-6.5 -0.6 -10.5 -2 Z'/>
        <path d='M2.5 -2 L5.8 -10 Q6.5 -11 7.2 -10 L10.5 -2 Q6.5 -0.6 2.5 -2 Z'/>
        <path d='M-10.5 3.5 Q0 8 10.5 3.5 Q8 12.5 0 13 Q-8 12.5 -10.5 3.5 Z M-4 5.3 L-4 8.4 L-1.6 8.4 L-1.6 5.6 Z M2 5.6 L2 8.6 L4.4 8.4 L4.4 5.3 Z' fill-rule='evenodd'/>
      </g>
    </g>
    <path id='fl' d='M0 -14 L3 -6 L10 -9 L7 -2 L13 2 L5 4 L6 11 L0 7 L-6 11 L-5 4 L-13 2 L-7 -2 L-10 -9 L-3 -6 Z'/>
    <g id='vl'>
      <path d='M0 0 C-7 -10 -18 -8 -20 -1 C-14 0 -9 4 -8 10 C-3 6 0 3 0 0 Z' fill='#6f8a46'/>
      <path d='M0 0 L-14 2' stroke='#4f6630' stroke-width='1'/>
    </g>
    <g id='cr'>
      <path d='M-3 6 L-19 15 L-17 11 L-21 11.5 L-18 8 L-21 7 L-6 2 Z' fill='#2c2438'/>
      <path d='M-5 4 C-6 -4 0 -10 8 -10 C14 -10 18 -6 18 0 C18 6 13 10 6 10 C1 10 -3 8 -5 4 Z' fill='url(#fsp)'/>
      <path d='M-3 3 C0 -3 7 -5 13 -2 C10 2 6 6 -1 7 Z' fill='#4e4363'/>
      <path d='M1 2 C4 1 8 1 11 -1 M0 5 C4 4 7 4 10 2' stroke='#2c2438' stroke-width='0.8' fill='none'/>
      <circle cx='15' cy='-11' r='5.6' fill='url(#fsp)'/>
      <path d='M19.5 -12.5 L28 -10.6 L19.8 -8.6 Z' fill='#8d849c'/>
      <path d='M19.6 -10.6 L27 -10.6' stroke='#5d546c' stroke-width='0.6'/>
      <circle cx='16.6' cy='-12.2' r='1.5' fill='#f3eefa'/>
      <circle cx='17' cy='-12.2' r='0.7' fill='#1c1626'/>
      <path d='M5 9.5 L4 15 M4 15 L1.5 16.5 M4 15 L6.5 16.5 M10 9.5 L10 15 M10 15 L7.6 16.5 M10 15 L12.4 16.5' stroke='#5d546c' stroke-width='1.2' stroke-linecap='round' fill='none'/>
    </g>
    <g id='spd'>
      <path d='M0 -40 L0 -7' stroke='#8d82a3' stroke-width='0.7'/>
      <g stroke='#2c2438' stroke-width='1.1' fill='none' stroke-linecap='round'>
        <path d='M-2 -2 Q-8 -9 -12 -4'/><path d='M-2 0 Q-10 -3 -13 2'/><path d='M-2 2 Q-10 3 -12 9'/><path d='M-2 3 Q-7 7 -8 13'/>
        <path d='M2 -2 Q8 -9 12 -4'/><path d='M2 0 Q10 -3 13 2'/><path d='M2 2 Q10 3 12 9'/><path d='M2 3 Q7 7 8 13'/>
      </g>
      <ellipse cx='0' cy='4.5' rx='4.6' ry='5.6' fill='url(#fsp)'/>
      <circle cx='0' cy='-3.4' r='3.2' fill='url(#fsp)'/>
      <ellipse cx='-1.5' cy='2.5' rx='1.2' ry='1.8' fill='#ffffff' opacity='0.35'/>
      <circle cx='-1.1' cy='-3.8' r='0.7' fill='#ffd36b'/><circle cx='1.1' cy='-3.8' r='0.7' fill='#ffd36b'/>
    </g>
    <g id='gh'>
      <path d='M-11 12 L-11 -2 C-11 -10 -6 -15 0 -15 C6 -15 11 -10 11 -2 L11 12 L7 9 L3.5 12 L0 9 L-3.5 12 L-7 9 Z' fill='#fbf8ff' stroke='#9a8cb4' stroke-width='1.1'/>
      <ellipse cx='-4' cy='-4' rx='1.8' ry='2.6' fill='#3d3350'/>
      <ellipse cx='4' cy='-4' rx='1.8' ry='2.6' fill='#3d3350'/>
      <ellipse cx='0' cy='2.5' rx='2' ry='2.6' fill='#3d3350'/>
    </g>
  </defs>
  <g opacity='0.75'>
    <g stroke='#8d82a3' stroke-width='0.9' fill='none' opacity='0.8'>
      <path d='M0 0 L58 58 M0 0 L74 20 M0 0 L22 74 M0 0 L80 0 M0 0 L0 80'/>
      <path d='M16 0 Q14 9 0 16'/><path d='M34 0 Q30 18 22 22 Q18 30 0 34'/>
      <path d='M54 0 Q48 22 40 40 Q22 48 0 54'/><path d='M72 0 Q66 26 58 58 Q26 66 0 72'/>
    </g>
    <use href='#spd' transform='translate(44 84) scale(1.05)'/>
    <path d='M340 112 C318 108 300 96 286 100 C272 104 262 92 246 96 M322 106 C318 94 324 84 318 76 M266 98 C268 110 262 118 266 128' stroke='#5e4f6a' stroke-width='3' fill='none' stroke-linecap='round'/>
    <use href='#cr' transform='translate(276 82) scale(1.05)'/>
    <use href='#cr' transform='translate(150 26) scale(0.6) rotate(-8)' opacity='0.75'/>
    <use href='#gh' transform='translate(30 186) scale(0.95) rotate(-6)'/>
    <use href='#gh' transform='translate(318 214) scale(0.62) rotate(8)'/>
    <path d='M8 300 C40 284 70 300 98 288 S150 280 176 300' stroke='#5f7a36' stroke-width='2.2' fill='none'/>
    <path d='M98 288 q6 -14 18 -10 q-8 4 -4 10' stroke='#5f7a36' stroke-width='1.3' fill='none'/>
    <use href='#vl' transform='translate(40 290) rotate(-20)'/>
    <use href='#vl' transform='translate(132 286) scale(0.85) rotate(160)'/>
    <use href='#fp' transform='translate(64 300) scale(1.15)'/>
    <use href='#fp' transform='translate(150 306) scale(0.72) rotate(6)'/>
    <use href='#fp' transform='translate(296 300) scale(0.85) rotate(-5)'/>
    <use href='#fl' fill='#c8642a' transform='translate(204 196) scale(0.75) rotate(-28)'/>
    <use href='#fl' fill='#a8402a' transform='translate(232 318) scale(0.55) rotate(70)'/>
    <use href='#fl' fill='#d0882e' transform='translate(110 150) scale(0.5) rotate(30)'/>
  </g>
</svg>`);

// ---------- Новый год 2027 ----------
// Плитки зимних фонов: снежинки, ёлки и звёзды у краёв, центр пустой —
// поле и клавиатура остаются читаемыми. Без фильтров и анимаций.
const W_FLAKE = "<g id='wf' stroke-linecap='round' fill='none'><path d='M0 -9 V9 M-7.8 -4.5 L7.8 4.5 M-7.8 4.5 L7.8 -4.5 M0 -5.5 L-2.4 -7.8 M0 -5.5 L2.4 -7.8 M0 5.5 L-2.4 7.8 M0 5.5 L2.4 7.8'/></g>";
const W_FIR = "<g id='wt'><path d='M0 -34 L12 -18 H6 L17 -5 H8 L20 8 H-20 L-8 -5 H-17 L-6 -18 H-12 Z'/><path d='M0 -34 L12 -18 H6 L3 -21 Z M-6 -18 L3 -10 L17 -5 H8 Z M-8 -5 L2 3 L20 8 Z' fill='#ffffff' opacity='0.8'/></g>";
const W_DARK = enc(`<svg xmlns='http://www.w3.org/2000/svg' width='340' height='340'>
  <defs>${W_FLAKE}${W_FIR}</defs>
  <g fill='#ffffff'>
    <circle cx='22' cy='30' r='1.3'/><circle cx='96' cy='14' r='1'/><circle cx='170' cy='40' r='1.4'/>
    <circle cx='250' cy='18' r='1.1'/><circle cx='318' cy='52' r='1.3'/><circle cx='40' cy='130' r='0.9'/>
    <circle cx='300' cy='150' r='1'/><circle cx='130' cy='300' r='1.1'/><circle cx='220' cy='270' r='0.9'/>
  </g>
  <path d='M300 70 a18 18 0 1 0 14 30 a14 14 0 1 1 -14 -30 Z' fill='#e9f3ff' opacity='0.85'/>
  <g stroke='#cfe6ff' stroke-width='1.6' opacity='0.55'>
    <use href='#wf' transform='translate(60 70) scale(1.1)'/>
    <use href='#wf' transform='translate(200 110) scale(0.8)'/>
    <use href='#wf' transform='translate(310 230) scale(1.2)'/>
    <use href='#wf' transform='translate(30 230) scale(0.7)'/>
    <use href='#wf' transform='translate(170 210) scale(0.6)'/>
  </g>
  <g fill='#1f5a54' opacity='0.75'>
    <use href='#wt' transform='translate(40 326) scale(0.9)'/>
    <use href='#wt' transform='translate(80 334) scale(0.6)'/>
    <use href='#wt' transform='translate(290 330) scale(0.75)'/>
  </g>
</svg>`);

const W_LIGHT = enc(`<svg xmlns='http://www.w3.org/2000/svg' width='340' height='340'>
  <defs>${W_FLAKE}${W_FIR}</defs>
  <g stroke='#7fb2e0' stroke-width='1.6' opacity='0.6'>
    <use href='#wf' transform='translate(46 52) scale(1.2)'/>
    <use href='#wf' transform='translate(176 28) scale(0.7)'/>
    <use href='#wf' transform='translate(300 80) scale(1)'/>
    <use href='#wf' transform='translate(26 200) scale(0.8)'/>
    <use href='#wf' transform='translate(318 210) scale(0.7)'/>
    <use href='#wf' transform='translate(200 180) scale(0.55)'/>
  </g>
  <g fill='#3f8f6a' opacity='0.6'>
    <use href='#wt' transform='translate(36 324) scale(0.85)'/>
    <use href='#wt' transform='translate(300 328) scale(0.95)'/>
    <use href='#wt' transform='translate(266 336) scale(0.6)'/>
  </g>
  <g fill='#ff7a7a' opacity='0.7'><circle cx='30' cy='312' r='2'/><circle cx='306' cy='318' r='2'/></g>
  <g fill='#ffc94a' opacity='0.8'><circle cx='44' cy='300' r='2'/><circle cx='294' cy='302' r='2'/></g>
</svg>`);

export const SHOP_ITEMS = [
  // ---------- Новый год 2027 ----------
  // Как и хэллоуинские: только с ленты наград, после ивента остаются у того,
  // кто получил.
  {
    id: 'bg-w-starry',
    category: 'background',
    theme: 'dark',
    event: 'winter',
    name: 'Звёздная зима',
    desc: 'Морозная ночь, месяц и снежинки над ёлками',
    payload: {
      gradient: [
        W_DARK,
        'radial-gradient(700px 300px at 50% -5%, rgba(120, 255, 210, 0.14), transparent 70%)',
        'radial-gradient(900px 520px at 50% 115%, rgba(140, 190, 255, 0.2), transparent 70%)',
        'linear-gradient(180deg, #0a1638 0%, #12285a 55%, #1b3a74 100%)'
      ].join(', '),
      previewSize: '210px 210px, auto, auto, auto'
    }
  },
  {
    id: 'bg-w-morning',
    category: 'background',
    theme: 'light',
    event: 'winter',
    name: 'Зимнее утро',
    desc: 'Розовый рассвет, иней и заснеженные ёлки',
    payload: {
      gradient: [
        W_LIGHT,
        'radial-gradient(1200px 360px at 50% 116%, rgba(255, 255, 255, 0.85), transparent 70%)',
        'linear-gradient(180deg, #dcebfb 0%, #eef3fb 50%, #fbe6ea 100%)'
      ].join(', '),
      previewSize: '210px 210px, auto, auto'
    }
  },
  {
    id: 'cells-w-frost',
    category: 'cells',
    event: 'winter',
    name: 'Иней',
    desc: 'Буквы не на месте — ледяные, верные — хвойные с инеем'
  },
  // ---------- Хэллоуин 2026 ----------
  // event — ивентовый товар: продаётся только за тыквы и только во время
  // ивента (цены — data/halloween.js), купленный остаётся навсегда и после
  // ивента стоит в своей категории как обычный.
  {
    id: 'bg-hw-night',
    category: 'background',
    theme: 'dark',
    event: 'halloween',
    name: 'Тыквенная ночь',
    desc: 'Лунный свет, летучие мыши и тыквы-фонари',
    payload: {
      gradient: [
        HW_DARK,
        'radial-gradient(circle at 86% 9%, #ffe6ad 0, #ffe6ad 26px, rgba(255, 230, 173, 0) 28px)',
        'radial-gradient(420px 420px at 86% 9%, rgba(255, 214, 140, 0.34), rgba(255, 170, 80, 0.10) 45%, transparent 70%)',
        'radial-gradient(900px 520px at 50% 115%, rgba(255, 120, 30, 0.22), transparent 70%)',
        'linear-gradient(180deg, #0f0820 0%, #1a0d2e 55%, #24102a 100%)'
      ].join(', '),
      // Плитка в 340 px шире карточки — в превью виден лишь угол с мышью.
      // В карточке магазина рисуем её вдвое мельче (Shop.jsx).
      previewSize: '210px 210px, auto, auto, auto, auto'
    }
  },
  {
    id: 'bg-hw-field',
    category: 'background',
    theme: 'light',
    event: 'halloween',
    name: 'Тыквенное поле',
    desc: 'Туманные сумерки, тыквы-фонари и паутина',
    payload: {
      gradient: [
        HW_FIELD,
        'radial-gradient(1300px 360px at 50% 116%, rgba(232, 128, 50, 0.28), transparent 70%)',
        'radial-gradient(900px 300px at 50% 62%, rgba(255, 255, 255, 0.35), transparent 70%)',
        'linear-gradient(180deg, #e6deef 0%, #efe3e6 50%, #efd6c4 100%)'
      ].join(', '),
      previewSize: '210px 210px, auto, auto, auto'
    }
  },
  {
    id: 'cells-hw-lights',
    category: 'cells',
    event: 'halloween',
    name: 'Тыквенные огоньки',
    desc: 'Буквы не на месте горят тыквой, верные — ведьминым зельем'
  },

  // ---------- Backgrounds ----------
  // Порядок в каталоге = порядок карточек в магазине. Новые фоны добавляем
  // В НАЧАЛО своей темы, чтобы свежее было видно сразу, без прокрутки.
  {
    id: 'bg-autumn-night',
    category: 'background',
    theme: 'dark',
    name: 'Ночной листопад',
    desc: 'Медная листва в тёплой темноте октября',
    price: 120,
    payload: {
      gradient: [
        AUTUMN_DARK,
        'radial-gradient(900px 520px at 50% -10%, rgba(220, 140, 50, 0.22), transparent 70%)',
        'linear-gradient(180deg, #17110b 0%, #241a11 60%, #1b130d 100%)'
      ].join(', ')
    }
  },
  {
    id: 'bg-sunset',
    category: 'background',
    theme: 'dark',
    name: 'Закат',
    desc: 'Тёплый закат сквозь пелену облаков',
    price: 50,
    payload: {
      gradient: [
        GRAIN,
        'radial-gradient(80% 60% at 50% 110%, rgba(255, 120, 70, 0.28), transparent 70%)',
        'radial-gradient(60% 50% at 50% 95%, rgba(255, 200, 110, 0.22), transparent 70%)',
        'linear-gradient(180deg, #1a0d1c 0%, #2b0e22 45%, #4a1820 80%, #6b2a1d 100%)'
      ].join(', ')
    }
  },
  {
    id: 'bg-ocean',
    category: 'background',
    theme: 'dark',
    name: 'Океан',
    desc: 'Спокойные волны в глубокой воде',
    price: 50,
    payload: {
      gradient: [
        WAVES,
        'radial-gradient(900px 600px at 50% -10%, rgba(120, 220, 240, 0.18), transparent 70%)',
        'linear-gradient(180deg, #051826, #061f30 50%, #062538)'
      ].join(', ')
    }
  },
  {
    id: 'bg-forest',
    category: 'background',
    theme: 'dark',
    name: 'Лес',
    desc: 'Хвойный лес на закатном горизонте',
    price: 50,
    payload: {
      gradient: [
        PINES,
        'radial-gradient(900px 500px at 50% -10%, rgba(220, 180, 120, 0.18), transparent 70%)',
        'linear-gradient(180deg, #082017 0%, #0a2a1b 60%, #0c2e1d 100%)'
      ].join(', ')
    }
  },
  {
    id: 'bg-rose',
    category: 'background',
    theme: 'dark',
    name: 'Лепестки',
    desc: 'Падающие розовые лепестки на тёплом фоне',
    price: 50,
    payload: {
      gradient: [
        PETALS,
        'radial-gradient(900px 500px at 30% -10%, rgba(255, 175, 200, 0.2), transparent 70%)',
        'radial-gradient(900px 500px at 100% 110%, rgba(255, 215, 170, 0.18), transparent 70%)',
        'linear-gradient(180deg, #1e0d16 0%, #260f1a 60%, #2c0f17 100%)'
      ].join(', ')
    }
  },
  {
    id: 'bg-stars',
    category: 'background',
    theme: 'dark',
    name: 'Звёздное небо',
    desc: 'Россыпь звёзд над глубоким космосом',
    price: 80,
    payload: {
      gradient: [
        STARS,
        'radial-gradient(800px 500px at 50% 30%, rgba(140, 110, 220, 0.22), transparent 70%)',
        'radial-gradient(900px 600px at 50% 110%, rgba(80, 140, 220, 0.18), transparent 70%)',
        'linear-gradient(180deg, #060818 0%, #0a0b22 60%, #060812 100%)'
      ].join(', ')
    }
  },
  {
    id: 'bg-aurora',
    category: 'background',
    theme: 'dark',
    name: 'Северное сияние',
    desc: 'Зелёно-фиолетовые волны полярного света',
    price: 80,
    payload: {
      gradient: [
        'radial-gradient(50% 40% at 25% 30%, rgba(120, 230, 180, 0.28), transparent 70%)',
        'radial-gradient(60% 50% at 75% 50%, rgba(140, 110, 240, 0.28), transparent 70%)',
        'radial-gradient(60% 40% at 50% 80%, rgba(100, 200, 240, 0.22), transparent 70%)',
        'linear-gradient(180deg, #050810 0%, #07091a 60%, #050810 100%)'
      ].join(', ')
    }
  },
  {
    id: 'bg-diamonds',
    category: 'background',
    theme: 'dark',
    name: 'Аметист',
    desc: 'Гранёный узор на фиолетовом фоне',
    price: 80,
    payload: {
      gradient: [
        DIAMONDS,
        'radial-gradient(900px 500px at 50% -10%, rgba(179, 136, 255, 0.18), transparent 70%)',
        'linear-gradient(180deg, #0c0820 0%, #140e2c 60%, #100924 100%)'
      ].join(', ')
    }
  },

  // ---------- Summer (light) backgrounds ----------
  {
    id: 'bg-autumn-park',
    category: 'background',
    theme: 'light',
    name: 'Золотая осень',
    desc: 'Кленовые листья, жёлуди и рябина в тёплом свете',
    price: 120,
    payload: {
      gradient: [
        AUTUMN_LIGHT,
        'radial-gradient(900px 520px at 50% -10%, rgba(255, 214, 150, 0.45), transparent 70%)',
        'linear-gradient(180deg, #fdf3e2 0%, #f8e3c4 60%, #f0cfa4 100%)'
      ].join(', ')
    }
  },
  {
    id: 'bg-summer-sky',
    category: 'background',
    theme: 'light',
    name: 'Летнее небо',
    desc: 'Голубое небо с пушистыми облаками',
    price: 80,
    payload: {
      gradient: [
        CLOUDS,
        'radial-gradient(900px 500px at 50% 100%, rgba(255, 230, 150, 0.35), transparent 70%)',
        'linear-gradient(180deg, #c2e8ff 0%, #9fd6ff 60%, #d8efff 100%)'
      ].join(', ')
    }
  },
  {
    id: 'bg-berries',
    category: 'background',
    theme: 'light',
    name: 'Ягоды',
    desc: 'Сладкие ягоды на кремовом фоне',
    price: 80,
    payload: {
      gradient: [
        BERRIES,
        'radial-gradient(800px 500px at 50% -10%, rgba(255, 220, 200, 0.45), transparent 70%)',
        'linear-gradient(180deg, #fff4ec 0%, #ffe6d4 60%, #ffd2b8 100%)'
      ].join(', ')
    }
  },
  {
    id: 'bg-meadow',
    category: 'background',
    theme: 'light',
    name: 'Ромашковый луг',
    desc: 'Полевые ромашки в траве на свежем ветру',
    price: 80,
    payload: {
      gradient: [
        MEADOW,
        'radial-gradient(800px 500px at 50% -10%, rgba(255, 245, 200, 0.45), transparent 70%)',
        'linear-gradient(180deg, #c8eaa2 0%, #9fd97d 55%, #84c860 100%)'
      ].join(', ')
    }
  },

  // ---------- Cell styles ----------
  {
    id: 'cells-neon',
    category: 'cells',
    name: 'Неоновые буквы',
    desc: 'Светящиеся буквы в клетках, как на вывеске',
    price: 80
  },
  {
    id: 'cells-emerald',
    category: 'cells',
    name: 'Изумрудные победы',
    desc: 'Верные клетки сияют живым изумрудом',
    price: 80
  },
  {
    id: 'cells-shimmer',
    category: 'cells',
    name: 'Золотое мерцание',
    desc: 'Клетки «не на месте» переливаются золотом',
    price: 80
  },

  // ---------- Boosts ----------
  {
    id: 'boost-double',
    category: 'boost',
    name: 'Двойные монеты',
    desc: 'Удваивает монеты за победы (база + бонус Букли) в течение 1 дня',
    price: boostPrice(60, 120),
    consumable: true
  },
  {
    id: 'boost-ad-coins',
    category: 'boost',
    name: 'Щедрая реклама',
    desc: '+4 монеты к каждому просмотру рекламы — на следующие 10 просмотров',
    price: boostPrice(20, 30),
    consumable: true
  },
  {
    id: 'boost-energy-cap',
    category: 'boost',
    name: 'Запас энергии',
    desc: 'Лимит энергии повышается до 7 на 2 дня',
    price: boostPrice(50, 100),
    consumable: true
  }
];

export const ITEM_BY_ID = Object.fromEntries(SHOP_ITEMS.map((i) => [i.id, i]));

export const getItem = (id) => ITEM_BY_ID[id];

export const itemsByCategory = (catId) =>
  SHOP_ITEMS.filter((i) => i.category === catId);
