import { useGameContext } from '../../context/GameContext.jsx';
import { eventDates, eventDaysLeft } from '../../lib/events.js';
import { trackMax } from '../../data/events/index.js';
import { earnedToday, nextStep, trackDone } from '../../lib/eventProgress.js';
import { todayKey } from '../../constants/game.js';
import { plural } from '../../utils/plural.js';
import { Modal } from '../Modal/Modal.jsx';
import { CurrencyIcon, EventBadge, stepInfo } from './EventIcons.jsx';
import { HalloweenHero, WinterHero } from './EventHero.jsx';

// Окно ивента: обложка с отсчётом, вход в режим и лента наград — наряды
// Букли, фоны, стиль клеток и монеты за собранную валюту. Валюта не
// тратится: ступень открывается сама, когда набрано нужное число.
// onPlayIce — вход в «Ледяную гонку», только у ивентов с ice в описании.
export function EventModal({ def, open, onClose, onPlay, onPlayIce, onOpenAchievements }) {
  const { stats, eventId, ice, status } = useGameContext();
  if (!open || !def) return null;
  const st = stats[def.id] || {};
  const earned = st.earned || 0;
  const max = trackMax(def);
  const today = earnedToday(st, todayKey());
  const days = eventDaysLeft(def.id);
  const playing = eventId === def.id && status === 'playing';
  const pct = Math.min(100, Math.round((today / def.dailyCap) * 100));
  const next = nextStep(def, st);
  const got = new Set(st.steps || []);
  const ui = def.ui;
  const [, u2, u5] = ui.unit;
  const Cur = () => <CurrencyIcon eventId={def.id} />;

  return (
    <Modal open={open} onClose={onClose} title={def.title} headerRight={<EventBadge eventId={def.id} till={false} />}>
      <div className="hw-hub">
        <div className="hw-hub__hero">
          {def.id === 'winter' ? <WinterHero /> : <HalloweenHero />}
          <div className="hw-hub__hero-text">
            <b>{def.modeTitle}</b>
            <span>{ui.tagline}</span>
          </div>
          <div className="hw-hub__timer">
            ещё {days} {plural(days, 'день', 'дня', 'дней')} · до {eventDates(def.id)?.endLabel}
          </div>
        </div>

        <button type="button" className="hw-cta" onClick={onPlay} onMouseDown={(e) => e.preventDefault()}>
          <Cur />
          <span className="hw-cta__label">
            <b>{playing && !ice ? 'Продолжить' : 'Играть'}</b>
            <small>{def.modeTitle} · без энергии</small>
          </span>
          <span className="hw-cta__go" aria-hidden="true">›</span>
        </button>

        {def.ice && onPlayIce && (
          <button type="button" className="hw-cta ev-cta--ice" onClick={onPlayIce} onMouseDown={(e) => e.preventDefault()}>
            <IceIcon />
            <span className="hw-cta__label">
              <b>{playing && ice ? 'Продолжить гонку' : def.iceTitle}</b>
              <small>Наперегонки со льдом · {u5} ×2</small>
            </span>
            <span className="hw-cta__go" aria-hidden="true">›</span>
          </button>
        )}

        <section className="hw-track" aria-label="Лента наград">
          <div className="hw-track__head">
            <b>Лента наград</b>
            <span className="hw-track__count"><Cur /> {earned} / {max}</span>
          </div>
          {trackDone(def, st) ? (
            <div className="hw-track__today">
              <span>Все награды получены — за загадки теперь опыт Букле</span>
            </div>
          ) : (
            <div className="hw-track__today">
              <span>Собрано сегодня: <b>{today}</b> из {def.dailyCap}</span>
              <span className="hw-track__bar" aria-hidden="true"><span style={{ width: `${pct}%` }} /></span>
            </div>
          )}
          <ol className="hw-track__steps">
            {def.track.map((s) => {
              const info = stepInfo(s);
              const done = got.has(s.id) || earned >= s.need;
              const isNext = s === next;
              return (
                <li
                  key={s.id}
                  className={`hw-step${done ? ' hw-step--done' : ''}${isNext ? ' hw-step--next' : ''}${s.grand ? ' hw-step--grand' : ''}`}
                >
                  <span className="hw-step__icon" aria-hidden="true">{info.icon}</span>
                  <span className="hw-step__body">
                    <span className="hw-step__name">{info.name}</span>
                    {s.grand && <span className="hw-step__tag">Главная награда</span>}
                    {isNext && <span className="hw-step__left">ещё {s.need - earned} <Cur /></span>}
                  </span>
                  <span className="hw-step__need">
                    {done ? '✓' : <>{s.need} <Cur /></>}
                  </span>
                </li>
              );
            })}
          </ol>
        </section>

        <div className="hw-hub__links hw-hub__links--one">
          <button type="button" className="hw-link" onClick={onOpenAchievements} onMouseDown={(e) => e.preventDefault()}>
            🏅 Достижения ивента
          </button>
        </div>

        <p className="hw-hub__note">
          За разгаданную загадку: с 1–2 попыток — 3 {u2}, с 3–4 — 2, с 5–6 — 1
          {def.ice ? ', в гонке вдвое больше' : ''}; до {def.dailyCap} в день, сверх лимита — опыт Букле.
          {' '}{cap(u5)} не тратятся — награды открываются сами, наряды и фоны остаются навсегда.
          Загадка над полем — подсказка за монеты.
        </p>
      </div>
    </Modal>
  );
}

const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

// Значок «Ледяной гонки»: льдинка-кристалл.
export function IceIcon({ className = '' }) {
  return (
    <svg className={`hw-pumpkin-ic ${className}`.trim()} viewBox="0 0 32 32" aria-hidden="true">
      <path d="M16 2 L26 10 L23 27 L9 27 L6 10 Z" fill="#a9e4ff" stroke="#2a6fa8" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M16 2 L16 27 M6 10 L26 10 M9 27 L16 10 L23 27" stroke="#ffffff" strokeWidth="1.2" fill="none" opacity="0.8" />
    </svg>
  );
}
