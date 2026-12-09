// Обложка: ночное небо, луна, холмы, тыквы-фонари и летучие мыши. Статичная
// картинка — анимаций в окне нет, чтобы не нагружать телефоны.
export function HalloweenHero() {
  return (
    <svg className="hw-hub__art" viewBox="0 0 360 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="hwh-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1b0f33" />
          <stop offset="0.6" stopColor="#3a1a4f" />
          <stop offset="1" stopColor="#6a2a3a" />
        </linearGradient>
        <radialGradient id="hwh-moon" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#fff3cf" />
          <stop offset="0.7" stopColor="#ffe2a0" />
          <stop offset="1" stopColor="#f2c66e" />
        </radialGradient>
        <radialGradient id="hwh-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="rgba(255, 214, 140, 0.55)" />
          <stop offset="1" stopColor="rgba(255, 214, 140, 0)" />
        </radialGradient>
        <radialGradient id="hwh-pk" cx="0.38" cy="0.32" r="0.75">
          <stop offset="0" stopColor="#ffc06a" />
          <stop offset="0.6" stopColor="#f07a12" />
          <stop offset="1" stopColor="#a8410a" />
        </radialGradient>
        <radialGradient id="hwh-pkglow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="rgba(255, 150, 40, 0.45)" />
          <stop offset="1" stopColor="rgba(255, 150, 40, 0)" />
        </radialGradient>
        <g id="hwh-pumpkin">
          <circle r="34" fill="url(#hwh-pkglow)" />
          <ellipse cx="-9" cy="2" rx="11" ry="13" fill="url(#hwh-pk)" />
          <ellipse cx="9" cy="2" rx="11" ry="13" fill="url(#hwh-pk)" />
          <ellipse cx="0" cy="1" rx="10" ry="14.5" fill="url(#hwh-pk)" />
          <path d="M-1 -13 Q0 -19 4 -21" stroke="#4f7a2a" strokeWidth="3" fill="none" strokeLinecap="round" />
          <g fill="#ffe08a">
            <path d="M-8 -3 L-3 -3 L-5.5 -8 Z" /><path d="M3 -3 L8 -3 L5.5 -8 Z" />
            <path d="M-8 3 L-5 6 L-2.5 4 L0 7 L2.5 4 L5 6 L8 3 Q0 12 -8 3 Z" />
          </g>
        </g>
        <path id="hwh-bat" d="M0 -2 L3 -7 L4 -2 C8 -6 15 -9 24 -6 C20 -3 20 1 21 4 C17 2 14 3 12 6 C10 3 7 3 5 6 C3 8 1 9 0 9 C-1 9 -3 8 -5 6 C-7 3 -10 3 -12 6 C-14 3 -17 2 -21 4 C-20 1 -20 -3 -24 -6 C-15 -9 -8 -6 -4 -2 L-3 -7 Z" />
      </defs>
      <rect width="360" height="150" fill="url(#hwh-sky)" />
      <g fill="#fff4d6">
        <circle cx="40" cy="22" r="1.2" /><circle cx="96" cy="40" r="0.9" /><circle cx="150" cy="16" r="1.1" />
        <circle cx="210" cy="34" r="0.8" /><circle cx="250" cy="12" r="1" /><circle cx="20" cy="70" r="0.8" />
      </g>
      <circle cx="292" cy="44" r="46" fill="url(#hwh-glow)" />
      <circle cx="292" cy="44" r="24" fill="url(#hwh-moon)" />
      <circle cx="284" cy="38" r="4" fill="#f2cf86" opacity="0.6" /><circle cx="299" cy="52" r="3" fill="#f2cf86" opacity="0.5" />
      <g fill="#120822">
        <use href="#hwh-bat" transform="translate(236 30) scale(0.75) rotate(-8)" />
        <use href="#hwh-bat" transform="translate(326 82) scale(0.55) rotate(10)" />
        <use href="#hwh-bat" transform="translate(196 58) scale(0.45) rotate(4)" />
      </g>
      <path d="M0 116 Q70 92 140 110 T280 104 T360 112 V150 H0 Z" fill="#1f0d2a" />
      <path d="M0 132 Q90 116 180 128 T360 126 V150 H0 Z" fill="#12071b" />
      <use href="#hwh-pumpkin" transform="translate(254 132) scale(0.62)" />
      <use href="#hwh-pumpkin" transform="translate(300 124) scale(1.05)" />
      <use href="#hwh-pumpkin" transform="translate(346 134) scale(0.6)" />
    </svg>
  );
}

// Зимняя обложка: ночное небо с северным сиянием, заснеженные холмы, ёлки
// в гирляндах и падающий снег. Статичная, как и хэллоуинская.
export function WinterHero() {
  const fir = (x, y, s, lights = true) => (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-3" y="0" width="6" height="8" fill="#4a2e1c" />
      <path d="M0 -46 L15 -26 H8 L21 -10 H11 L25 2 H-25 L-11 -10 H-21 L-8 -26 H-15 Z" fill="#1f6b4a" />
      <path d="M0 -46 L15 -26 H8 L4 -30 Z M-8 -26 L3 -14 L21 -10 H11 Z M-11 -10 L2 0 L25 2 Z" fill="#ffffff" opacity="0.85" />
      {lights && (
        <g>
          <circle cx="-6" cy="-20" r="2" fill="#ffd24a" /><circle cx="7" cy="-14" r="2" fill="#ff6b6b" />
          <circle cx="-10" cy="-4" r="2" fill="#7fd3ff" /><circle cx="12" cy="-2" r="2" fill="#ffd24a" />
          <circle cx="2" cy="-32" r="1.8" fill="#7fd3ff" />
        </g>
      )}
      <path d="M0 -52 L1.6 -48 L5.6 -48 L2.4 -45.6 L3.6 -41.6 L0 -44 L-3.6 -41.6 L-2.4 -45.6 L-5.6 -48 L-1.6 -48 Z" fill="#ffd24a" />
    </g>
  );
  return (
    <svg className="hw-hub__art" viewBox="0 0 360 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="wh-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0b1840" />
          <stop offset="0.65" stopColor="#1d3d7a" />
          <stop offset="1" stopColor="#3d6fb0" />
        </linearGradient>
        <linearGradient id="wh-aurora" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="rgba(110, 255, 200, 0)" />
          <stop offset="0.35" stopColor="rgba(110, 255, 200, 0.4)" />
          <stop offset="0.7" stopColor="rgba(150, 170, 255, 0.35)" />
          <stop offset="1" stopColor="rgba(150, 170, 255, 0)" />
        </linearGradient>
        <radialGradient id="wh-moon" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#d6e9ff" />
        </radialGradient>
        <radialGradient id="wh-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="rgba(200, 230, 255, 0.45)" />
          <stop offset="1" stopColor="rgba(200, 230, 255, 0)" />
        </radialGradient>
      </defs>
      <rect width="360" height="150" fill="url(#wh-sky)" />
      <path d="M-10 40 Q80 10 170 38 T370 26 L370 54 Q260 70 170 58 T-10 66 Z" fill="url(#wh-aurora)" />
      <g fill="#ffffff">
        <circle cx="30" cy="18" r="1.1" /><circle cx="88" cy="30" r="0.8" /><circle cx="140" cy="12" r="1" />
        <circle cx="200" cy="22" r="0.8" /><circle cx="232" cy="8" r="1.1" /><circle cx="16" cy="60" r="0.8" />
      </g>
      <circle cx="300" cy="38" r="40" fill="url(#wh-glow)" />
      <circle cx="300" cy="38" r="19" fill="url(#wh-moon)" />
      <path d="M0 128 Q80 112 160 124 T300 116 T360 122 V150 H0 Z" fill="#cfe3f7" />
      <path d="M0 140 Q100 130 190 138 T360 134 V150 H0 Z" fill="#eef6ff" />
      {fir(238, 128, 0.85)}
      {fir(282, 124, 1.15)}
      {fir(334, 132, 0.8)}
      {fir(204, 134, 0.55, false)}
      <g fill="#ffffff" opacity="0.9">
        <circle cx="60" cy="50" r="1.6" /><circle cx="120" cy="76" r="1.3" /><circle cx="178" cy="46" r="1.5" />
        <circle cx="250" cy="70" r="1.2" /><circle cx="96" cy="100" r="1.4" /><circle cx="340" cy="70" r="1.3" />
        <circle cx="36" cy="88" r="1.2" /><circle cx="214" cy="92" r="1.1" />
      </g>
    </svg>
  );
}
