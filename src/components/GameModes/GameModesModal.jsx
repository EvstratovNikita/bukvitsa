import { Modal } from '../Modal/Modal.jsx';
import { useGameContext } from '../../context/GameContext.jsx';
import { BoltIcon } from '../icons/Icon.jsx';
import { CurrencyIcon, EventBadge } from '../Event/EventIcons.jsx';
import { IceIcon } from '../Event/EventModal.jsx';

const MODES = [
  {
    length: 4,
    title: '4 буквы',
    sample: 'ВАЗА',
    accent: 'mode--four'
  },
  {
    length: 6,
    title: '6 букв',
    sample: 'РАКЕТА',
    accent: 'mode--six'
  }
];

// "Режимы игры" picker. Tap on a mode → useGame.setGameLength(N) which
// starts a fresh round at that length — no energy cost, no coin reward.
// Each 5 plays in 4/6 modes refunds +1 energy to the canonical 5-letter
// mode (capped at 3 per day).
// onPicked — выбор сделан (а не окно просто закрыли): главное меню VK по нему
// уходит, и игрок сразу попадает на поле с новой партией.
// onPlayEvent — есть только пока идёт ивент: карточка его режима первой,
// в ивентовом оформлении; onPlayIce — «Ледяная гонка» зимнего ивента.
export function GameModesModal({ open, onClose, onPicked, eventDef, onPlayEvent, onPlayIce }) {
  const { setGameLength, wordLength, eventId, ice, exitEvent } = useGameContext();
  const inHw = Boolean(eventId);
  const def = eventDef;

  const onPick = (length) => {
    setGameLength(length);
    onClose();
    onPicked?.();
  };

  return (
    <Modal open={open} onClose={onClose} title="Режимы игры">
      <div className="modes">
        <p className="modes__hint">
          Без траты энергии, только опыт питомцу. Каждые 5 побед —
          +1 энергия (до 3 в день).
        </p>

        {inHw ? (
          <button
            type="button"
            className="btn modes__back"
            onClick={() => { exitEvent(); onClose(); onPicked?.(); }}
            onMouseDown={(e) => e.preventDefault()}
          >
            ← Вернуться к обычной игре
          </button>
        ) : wordLength !== 5 && (
          <button
            type="button"
            className="btn modes__back"
            onClick={() => onPick(5)}
            onMouseDown={(e) => e.preventDefault()}
          >
            ← Вернуться на 5 букв
          </button>
        )}

        {onPlayEvent && def && (inHw && !ice ? (
          <div className="mode-now hw-frame hw-mode-now">
            <span className="mode-now__title"><CurrencyIcon eventId={def.id} /> {def.modeTitle}</span>
            <span className="mode-now__badge">Сейчас играешь</span>
          </div>
        ) : (
          <button
            type="button"
            className="hw-mode-card hw-frame"
            onClick={onPlayEvent}
            onMouseDown={(e) => e.preventDefault()}
          >
            <span className="hw-mode-card__top">
              <span className="hw-mode-card__title">{def.modeTitle}</span>
              <EventBadge eventId={def.id} />
            </span>
            <span className="hw-mode-card__desc">{def.ui.modeDesc}</span>
            <span className="hw-mode-card__foot">
              <span className="hw-mode-card__sample" aria-hidden="true">
                {[...def.ui.sample].map((ch, i) => <span key={i} className="hw-mode-card__cell">{ch}</span>)}
              </span>
              <span className="mode-card__free"><BoltIcon /><span>бесплатно</span></span>
            </span>
          </button>
        ))}

        {onPlayIce && def?.ice && (inHw && ice ? (
          <div className="mode-now hw-frame hw-mode-now">
            <span className="mode-now__title"><IceIcon /> {def.iceTitle}</span>
            <span className="mode-now__badge">Сейчас играешь</span>
          </div>
        ) : (
          <button
            type="button"
            className="hw-mode-card hw-frame ev-mode-card--ice"
            onClick={onPlayIce}
            onMouseDown={(e) => e.preventDefault()}
          >
            <span className="hw-mode-card__top">
              <span className="hw-mode-card__title">{def.iceTitle}</span>
              <EventBadge eventId={def.id} />
            </span>
            <span className="hw-mode-card__desc">{def.ui.iceDesc}</span>
            <span className="hw-mode-card__foot">
              <span className="hw-mode-card__sample" aria-hidden="true">
                {[...'ЛЕДОК'].map((ch, i) => <span key={i} className="hw-mode-card__cell">{ch}</span>)}
              </span>
              <span className="mode-card__free"><BoltIcon /><span>бесплатно</span></span>
            </span>
          </button>
        ))}

        {MODES.map((m) => {
          const active = !inHw && wordLength === m.length;
          // Режим, в котором игрок уже находится, показываем строкой, а не
          // карточкой: полноразмерная карточка с описанием и превью
          // выталкивала модалку в скролл на 4 и 6 буквах.
          if (active) {
            return (
              <div key={m.length} className={`mode-now ${m.accent}`}>
                <span className="mode-now__title">{m.title}</span>
                <span className="mode-now__badge">Сейчас играешь</span>
              </div>
            );
          }
          return (
            <button
              key={m.length}
              type="button"
              className={`mode-card ${m.accent}`}
              onClick={() => onPick(m.length)}
              onMouseDown={(e) => e.preventDefault()}
            >
              <div className="mode-card__title">{m.title}</div>
              <div className="mode-card__preview" aria-hidden="true">
                {[...m.sample].map((ch, i) => (
                  <span key={i} className="mode-card__cell">{ch}</span>
                ))}
              </div>
              <span className="mode-card__half mode-card__free" aria-label="бесплатно">
                <BoltIcon />
                <span>бесплатно</span>
              </span>
            </button>
          );
        })}

        {!inHw && wordLength === 5 && (
          <p className="modes__foot">
            Сейчас: <b>основной режим, 5 букв</b>.
          </p>
        )}
      </div>
    </Modal>
  );
}
