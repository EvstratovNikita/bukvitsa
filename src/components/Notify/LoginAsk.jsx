import { useEffect, useRef, useState } from 'react';
import { GAME_STATUS } from '../../constants/game.js';
import { useGameContext } from '../../context/GameContext.jsx';
import { isPlaygama } from '../../lib/platform.js';
import { flushSave, pgCanLogin, pgIsAuthorized, pgLogin } from '../../lib/playgama.js';
import { tr } from '../../lib/lang.js';
import { storage } from '../../utils/storage.js';
import { CloseIcon, UserIcon } from '../icons/Icon.jsx';

// Вход в аккаунт Playgama: одна логика для карточки и строки меню.
export function usePlaygamaLogin() {
  const { showToast, adoptPlaygamaAccount } = useGameContext();
  const [busy, setBusy] = useState(false);
  const login = async () => {
    setBusy(true);
    const account = await pgLogin();
    setBusy(false);
    if (!account) return false;
    adoptPlaygamaAccount?.(account);
    // Слитая статистика доезжает до хранилища со следующим рендером — и сразу
    // на площадку, а не через обычные 20 с: до этого на аккаунте лежит копия гостя.
    setTimeout(flushSave, 600);
    showToast?.(tr('Вход выполнен — прогресс объединён с аккаунтом'));
    return true;
  };
  return { login, busy };
}

// Просьба войти — только Playgama, только гостю, после сыгранного слова.
//
// Гость хранит прогресс в браузере, и Safari на iPhone его стирает; у
// вошедшего прогресс на сервере площадки. Спрашиваем дважды: после второго
// слова и, если отказался, после десятого. Дальше — только строка в меню.
const ASK_KEY = 'wordle-ru:login-ask';
const ASK_AT = [2, 10];       // после скольких сыгранных слов
const SHOW_DELAY_MS = 1400;   // после анимации конца партии
const AUTO_HIDE_MS = 15000;

function mayAsk(played) {
  if (!isPlaygama || !pgCanLogin() || pgIsAuthorized()) return false;
  const n = storage.get(ASK_KEY, 0) || 0;
  return n < ASK_AT.length && played >= ASK_AT[n];
}

export function LoginAsk() {
  const { status, solution, stats } = useGameContext();
  const { login, busy } = usePlaygamaLogin();
  const [open, setOpen] = useState(false);
  const shownFor = useRef(null);
  // Слово дня считается отдельно (stats.daily), а для просьбы важно любое слово.
  const played = (stats?.played || 0) + (stats?.daily?.gamesPlayed || 0);

  useEffect(() => {
    const over = status === GAME_STATUS.WON || status === GAME_STATUS.LOST;
    if (!over || shownFor.current === solution || !mayAsk(played)) return;
    shownFor.current = solution;
    const t = setTimeout(() => {
      storage.set(ASK_KEY, (storage.get(ASK_KEY, 0) || 0) + 1);
      setOpen(true);
    }, SHOW_DELAY_MS);
    return () => clearTimeout(t);
  }, [status, solution, played]);

  // Новая партия — карточка больше не к месту.
  useEffect(() => { if (status === GAME_STATUS.PLAYING) setOpen(false); }, [status]);

  useEffect(() => {
    if (!open || busy) return;
    const t = setTimeout(() => setOpen(false), AUTO_HIDE_MS);
    return () => clearTimeout(t);
  }, [open, busy]);

  if (!open) return null;

  const onLogin = async () => {
    await login();
    setOpen(false);
  };

  return (
    <div className="notify-ask" role="dialog" aria-label={tr('Сохрани прогресс')}>
      <span className="notify-ask__icon"><UserIcon /></span>
      <span className="notify-ask__text">
        <b>{tr('Сохрани прогресс')}</b>
        <span>{tr('Войди, чтобы прогресс не пропал и был на всех устройствах')}</span>
      </span>
      <button type="button" className="notify-ask__yes" onClick={onLogin} disabled={busy}
        onMouseDown={(e) => e.preventDefault()}>
        {busy ? '…' : tr('Войти')}
      </button>
      <button type="button" className="notify-ask__close" aria-label={tr('Не сейчас')}
        onClick={() => setOpen(false)} onMouseDown={(e) => e.preventDefault()}>
        <CloseIcon />
      </button>
    </div>
  );
}
