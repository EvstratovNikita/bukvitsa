import { useGameContext } from '../../context/GameContext.jsx';
import { eventDaysLeft } from '../../lib/events.js';
import { trackMax } from '../../data/events/index.js';
import { plural } from '../../utils/plural.js';
import { CurrencyIcon } from './EventIcons.jsx';

// Баннер ивента в главном меню, между «Играть» и сеткой разделов. Тонкая
// шкала — пройденная часть ленты наград.
export function EventBanner({ def, onOpen }) {
  const { stats } = useGameContext();
  const earned = stats[def.id]?.earned || 0;
  const max = trackMax(def);
  const pct = Math.round((earned / max) * 100);
  const days = eventDaysLeft(def.id);

  return (
    <button type="button" className="hw-banner" onClick={onOpen} onMouseDown={(e) => e.preventDefault()}>
      <span className="hw-banner__art" aria-hidden="true">
        <CurrencyIcon eventId={def.id} />
      </span>
      <span className="hw-banner__text">
        <span className="hw-banner__title">{def.title}</span>
        <span className="hw-banner__sub">
          Лента {earned}/{max} <CurrencyIcon eventId={def.id} /> · ещё {days} {plural(days, 'день', 'дня', 'дней')}
        </span>
        <span className="hw-banner__bar" aria-hidden="true"><i style={{ width: `${Math.max(4, Math.min(100, pct))}%` }} /></span>
      </span>
      <span className="hw-banner__go" aria-hidden="true">›</span>
    </button>
  );
}

// Украшение главного меню: летучие мыши у Хэллоуина, снег у Нового года.
export function EventDecor({ def }) {
  return def.ui?.decor === 'snow' ? <MenuSnow /> : <HalloweenBats />;
}

// Летучие мыши над меню планируют: слой летит (transform), крылья не машут.
// Взмах пробовали дважды — кадрами через steps()/opacity и сжатием span — и оба
// раза он считался на главном потоке: меню в простое 35% занятости против 10%
// (замер, CPU ×4). Анимировать сам <svg> тоже нельзя — Chrome ведёт его на
// главном потоке.
const BAT = 'M0 -2 L3 -7 L4 -2 C8 -6 15 -9 24 -6 C20 -3 20 1 21 4 C17 2 14 3 12 6 C10 3 7 3 5 6 C3 8 1 9 0 9 C-1 9 -3 8 -5 6 C-7 3 -10 3 -12 6 C-14 3 -17 2 -21 4 C-20 1 -20 -3 -24 -6 C-15 -9 -8 -6 -4 -2 L-3 -7 Z';

function HalloweenBats() {
  return (
    <span className="hw-bats" aria-hidden="true">
      {[1, 2, 3].map((n) => (
        <span key={n} className={`hw-bat hw-bat--${n}`}>
          <svg className="hw-bat__f" viewBox="-26 -22 52 34"><path d={BAT} /></svg>
        </span>
      ))}
    </span>
  );
}

// Снег над меню. По урокам летучих мышей: двигаются только слои-обёртки
// (transform), сами точки — статичный фон-картинка без анимаций внутри.
// Два слоя с разной скоростью дают глубину; при reduced-motion стоят.
function MenuSnow() {
  return (
    <span className="ev-snow" aria-hidden="true">
      <i className="ev-snow__layer ev-snow__layer--far" />
      <i className="ev-snow__layer ev-snow__layer--near" />
    </span>
  );
}
