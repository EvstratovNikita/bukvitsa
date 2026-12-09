import { eventDates } from '../../lib/events.js';
import { getEvent } from '../../data/events/index.js';
import { getDecoration } from '../../data/petDecorations.js';
import { getItem } from '../../data/shopItems.js';

// Общие мелочи оформления ивентов: значок валюты, плашка ивента, описание
// награды ленты. Значки свои, а не эмодзи: эмодзи на разных телефонах
// рисуются по-разному, а значок должен совпадать с нарядами и фонами.

// Тыква-фонарь — валюта «Ночи тыкв».
export function PumpkinIcon({ className = '' }) {
  return (
    <svg className={`hw-pumpkin-ic ${className}`.trim()} viewBox="0 0 32 32" aria-hidden="true">
      <ellipse cx="10.5" cy="18" rx="7.5" ry="9.5" fill="#e8741c" />
      <ellipse cx="21.5" cy="18" rx="7.5" ry="9.5" fill="#e8741c" />
      <ellipse cx="16" cy="17.5" rx="7" ry="10.5" fill="#ff9330" />
      <path d="M13 9 Q12 17 13 27 M19 9 Q20 17 19 27" stroke="#b8520f" strokeWidth="1" fill="none" opacity="0.7" />
      <path d="M15.6 8.2 Q15.8 4.6 18.6 3.2" stroke="#4f7a2a" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      <g fill="#ffe08a">
        <path d="M10.8 15.6 L14 15.6 L12.4 12.6 Z" />
        <path d="M18 15.6 L21.2 15.6 L19.6 12.6 Z" />
        <path d="M10.6 19.4 L12.6 21.2 L14.4 19.8 L16 21.6 L17.6 19.8 L19.4 21.2 L21.4 19.4 Q16 26 10.6 19.4 Z" />
      </g>
    </svg>
  );
}

// Снежинка — валюта зимнего ивента. Шесть лучей с веточками, голубая с
// тёмной обводкой: читается и на светлом, и на тёмном фоне.
const RAY = 'M16 16 L16 3.5 M16 7.5 L12.8 4.6 M16 7.5 L19.2 4.6 M16 11.5 L13.4 9.2 M16 11.5 L18.6 9.2';
export function SnowflakeIcon({ className = '' }) {
  return (
    <svg className={`hw-pumpkin-ic ev-snow-ic ${className}`.trim()} viewBox="0 0 32 32" aria-hidden="true">
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <g stroke="#1e4f86" strokeWidth="4.2">
          {[0, 60, 120, 180, 240, 300].map((a) => <path key={a} d={RAY} transform={`rotate(${a} 16 16)`} />)}
        </g>
        <g stroke="#bfe9ff" strokeWidth="2.2">
          {[0, 60, 120, 180, 240, 300].map((a) => <path key={a} d={RAY} transform={`rotate(${a} 16 16)`} />)}
        </g>
      </g>
      <circle cx="16" cy="16" r="2.6" fill="#ffffff" stroke="#1e4f86" strokeWidth="1.2" />
    </svg>
  );
}

// Ёлочка — плашка новогоднего контента.
export function FirIcon({ className = '' }) {
  return (
    <svg className={`hw-pumpkin-ic ${className}`.trim()} viewBox="0 0 32 32" aria-hidden="true">
      <rect x="14" y="25" width="4" height="5" rx="1" fill="#7a4a2a" />
      <path d="M16 2 L24 12 H20 L27 20 H22 L29 27 H3 L10 20 H5 L12 12 H8 Z" fill="#2f9d5c" stroke="#1d6b3c" strokeWidth="1.2" strokeLinejoin="round" />
      <circle cx="12" cy="18" r="1.6" fill="#ff5d5d" />
      <circle cx="20" cy="22" r="1.6" fill="#ffd24a" />
      <circle cx="17" cy="13" r="1.4" fill="#7fd3ff" />
      <path d="M16 0.5 L17 3 L19.6 3 L17.5 4.6 L18.3 7.2 L16 5.6 L13.7 7.2 L14.5 4.6 L12.4 3 L15 3 Z" fill="#ffd24a" />
    </svg>
  );
}

// Значок валюты ивента.
export function CurrencyIcon({ eventId, className }) {
  return eventId === 'winter' ? <SnowflakeIcon className={className} /> : <PumpkinIcon className={className} />;
}

// Значок плашки: тыква у Хэллоуина, ёлка у Нового года.
const BadgeIcon = ({ eventId }) => (eventId === 'winter' ? <FirIcon /> : <PumpkinIcon />);

// Плашка «Хэллоуин · до 3.11» — ей помечен весь ивентовый контент.
export function EventBadge({ eventId = 'halloween', till = true, className = '' }) {
  const def = getEvent(eventId);
  const dates = eventDates(eventId);
  return (
    <span className={`hw-badge ${className}`.trim()} data-ev={eventId}>
      <BadgeIcon eventId={eventId} />
      <span>{def?.ui?.badge}</span>
      {till && dates && <span className="hw-badge__till">до {dates.endLabel}</span>}
    </span>
  );
}

// Предмет ивента: значок и название для витрины и панелей.
export function itemInfo(id) {
  const d = getDecoration(id);
  if (d) return { icon: d.icon, name: d.name, kind: 'deco' };
  const it = getItem(id);
  if (it?.category === 'cells') return { icon: '✨', name: `Стиль клеток «${it.name}»`, kind: 'cells' };
  if (it) return { icon: it.theme === 'light' ? '🌅' : '🌙', name: `Фон «${it.name}»`, kind: 'background' };
  return { icon: '🎁', name: id, kind: 'unknown' };
}

// Награда ступени ленты: предмет или монеты.
export function stepInfo(step) {
  if (step.kind === 'coins') return { icon: '🪙', name: `${step.amount} монет`, kind: 'coins' };
  return itemInfo(step.ref);
}
