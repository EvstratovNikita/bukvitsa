import { GAME_STATUS, HINT_COST, todayKey } from '../../constants/game.js';
import { useGameContext } from '../../context/GameContext.jsx';
import { getEvent, trackMax } from '../../data/events/index.js';
import { earnedToday, nextStep, trackDone } from '../../lib/eventProgress.js';
import { plural } from '../../utils/plural.js';
import { CoinIcon } from '../icons/Icon.jsx';
import { CurrencyIcon, stepInfo } from './EventIcons.jsx';

// Куски интерфейса партии в режиме ивента («Загадки ночи», «Зимние загадки»).
// Тексты и валюта — из описания ивента (data/events/*).

const lettersLabel = (n) => `${n} ${plural(n, 'буква', 'буквы', 'букв')}`;

// Загадка над полем. С ней слово угадывается почти сразу, поэтому она —
// платная подсказка: сначала только «загадка спрятана» и кнопка с ценой.
// После партии загадку показывают панели конца партии.
export function RiddleCard() {
  const { riddle, riddleShown, revealRiddle, wordLength, status, stats, eventId } = useGameContext();
  const def = getEvent(eventId);
  if (!riddle || !def) return null;
  const open = riddleShown || status !== GAME_STATUS.PLAYING;
  const cantAfford = (stats.coins || 0) < HINT_COST.RIDDLE;
  return (
    <div className={`hw-riddle${open ? '' : ' hw-riddle--closed'}`} role="note" aria-label="Загадка">
      <div className="hw-riddle__head">
        <CurrencyIcon eventId={eventId} />
        <span className="hw-riddle__title">{def.ui.riddleTitle}</span>
        <span className="hw-riddle__len">{lettersLabel(wordLength)}</span>
      </div>
      {open ? (
        <p className="hw-riddle__text">{riddle.riddle}</p>
      ) : (
        <div className="hw-riddle__closed">
          <span className="hw-riddle__hint">{def.ui.hidden}</span>
          <button
            type="button"
            className="hw-riddle__btn"
            onClick={revealRiddle}
            onMouseDown={(e) => e.preventDefault()}
            disabled={cantAfford}
            title={cantAfford ? 'Не хватает монет' : 'Открыть загадку'}
          >
            <span>Загадка</span>
            <CoinIcon />
            <b>{HINT_COST.RIDDLE}</b>
          </button>
        </div>
      )}
    </div>
  );
}

// Счётчик валюты ивента в верхней панели вместо энергии: режим её не тратит.
export function CurrencyBadge({ eventId, onClick }) {
  const { stats } = useGameContext();
  const def = getEvent(eventId);
  const n = stats[eventId]?.earned || 0;
  return (
    <button
      type="button"
      className="hw-pumpkins"
      onClick={onClick}
      onMouseDown={(e) => e.preventDefault()}
      aria-label={`${cap(def?.ui.unit[1] || '')}: ${n}. Открыть ленту наград`}
      title="Лента наград"
    >
      <CurrencyIcon eventId={eventId} />
      <span className="hw-pumpkins__value">{n}</span>
    </button>
  );
}

const cap = (t) => t.charAt(0).toUpperCase() + t.slice(1);

// Итог загадки — для панели конца партии и окна победы: сколько валюты,
// что открылось на ленте, сколько ещё можно собрать сегодня, что дальше.
export function EventRoundResult({ compact = false }) {
  const { stats, lastEvent, status, eventId } = useGameContext();
  const def = getEvent(eventId);
  if (!def) return null;
  const st = stats[def.id] || {};
  const earned = st.earned || 0;
  const max = trackMax(def);
  const cap_ = def.dailyCap;
  const [u1, u2, u5] = def.ui.unit;
  const Cur = () => <CurrencyIcon eventId={def.id} />;
  const won = status === GAME_STATUS.WON;
  const gained = lastEvent?.gained || 0;
  const bonusXp = lastEvent?.bonusXp || 0;
  const opened = won ? (lastEvent?.newSteps || []) : [];
  const today = earnedToday(st, todayKey());
  const capped = today >= cap_;
  const next = nextStep(def, st);
  const prevNeed = next ? (def.track[def.track.indexOf(next) - 1]?.need || 0) : max;
  const pct = next ? Math.round(((earned - prevNeed) / (next.need - prevNeed)) * 100) : 100;
  const done = trackDone(def, st);

  return (
    <div className={`hw-result${compact ? ' hw-result--compact' : ''}`}>
      {won && gained > 0 && (
        <div className="hw-result__gain">
          <Cur />
          <span>+{gained}</span>
          <small>{plural(gained, u1, u2, u5)}</small>
        </div>
      )}
      {/* Открытые этой победой ступени. В узкой панели под полем больше одной
          плашки сжимали поле — там несколько наград идут одной строкой. */}
      {compact && opened.length > 1 ? (
        <div className="hw-result__icons">
          <small>Награды ленты</small>
          <span>{opened.map((s) => stepInfo(s).icon).join(' ')}</span>
        </div>
      ) : opened.length > 0 && (
        <div className="hw-result__new">
          {opened.map((s) => {
            const info = stepInfo(s);
            return (
              <div key={s.id} className={`hw-reward-chip${s.grand ? ' hw-reward-chip--grand' : ''}`}>
                <span className="hw-reward-chip__icon" aria-hidden="true">{info.icon}</span>
                <span className="hw-reward-chip__text">
                  <small>{s.grand ? 'Главная награда' : 'Награда ленты'}</small>
                  <b>{info.name}</b>
                </span>
              </div>
            );
          })}
        </div>
      )}
      {won && bonusXp > 0 && (
        <div className="hw-result__capped">
          {done ? (
            <>Лента пройдена — вместо {def.ui.unitGen} <b>+{bonusXp} опыта</b> Букле</>
          ) : (
            <>
              {gained > 0 ? `Лимит ${def.ui.unitGen} на сегодня набран` : `${cap(u5)} на сегодня собраны`} — вместо них
              {' '}<b>+{bonusXp} опыта</b> Букле. Завтра снова {cap_} <Cur />
            </>
          )}
        </div>
      )}
      {won && gained === 0 && !bonusXp && capped && !done && (
        <div className="hw-result__capped">{cap(u5)} на сегодня собраны — завтра ещё {cap_}</div>
      )}
      <div className="hw-result__track">
        <div className="hw-result__bar" aria-hidden="true">
          <span className="hw-result__fill" style={{ width: `${Math.max(0, Math.min(100, pct))}%` }} />
        </div>
        <div className="hw-result__text">
          {next ? (
            <>
              Ещё <b>{next.need - earned}</b> <Cur /> до: {stepInfo(next).name}
              {!compact && <> · за сегодня {today}/{cap_}</>}
            </>
          ) : (
            <>Лента пройдена — все награды ивента твои!</>
          )}
        </div>
      </div>
    </div>
  );
}
