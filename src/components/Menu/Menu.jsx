import { useEffect, useState } from 'react';
import { isSupabaseConfigured, supabase } from '../../lib/supabase.js';
import { isYandex, openAuth, getPlayerInfo } from '../../lib/yandex.js';
import { escAllowed, isEmbedded, isPlaygama } from '../../lib/platform.js';
import { pgCanLogin, pgIsAuthorized, pgPlayerName } from '../../lib/playgama.js';
import { usePlaygamaLogin } from '../Notify/LoginAsk.jsx';
import { hasLeaderboard } from '../../lib/leaderboard.js';
import { ACHIEVEMENT_IDS, unclaimedAchievementIds } from '../../data/achievements.js';
import { useGameContext } from '../../context/GameContext.jsx';
import {
  AwardIcon,
  CloseIcon,
  CoinIcon,
  HelpIcon,
  LogoutIcon,
  MailIcon,
  MenuIcon,
  SettingsIcon,
  ShopIcon,
  StatsIcon,
  TrophyIcon,
  UserIcon
} from '../icons/Icon.jsx';
import { tr } from '../../lib/lang.js';

export function MenuButton({ onClick }) {
  return (
    <button
      type="button"
      className="iconbtn iconbtn--accent"
      data-tour="menu"
      onClick={onClick}
      onMouseDown={(e) => e.preventDefault()}
      aria-label={tr('Меню')}
      title={tr('Меню')}
    >
      <MenuIcon />
    </button>
  );
}

export function SideMenu({ open, onClose, onOpenShop, onOpenStats, onOpenHelp, onOpenAuth, onOpenAchievements, onOpenSettings, onOpenFeedback, onOpenLeaderboard }) {
  const { stats, auth } = useGameContext();
  // Считаем только те id, что есть в каталоге: в сохранёнках могли остаться
  // достижения удалённых категорий (например, «Друзья»), и бейдж показывал
  // бы больше, чем видно в самом списке.
  // На VK и Яндексе награды забирают кнопкой — значок считает не забранные;
  // в вебе награду начисляет сервер сразу, там значок — число открытых.
  const unlockedCount = isEmbedded
    ? unclaimedAchievementIds(stats).length
    : (stats.unlockedAchievements || []).filter((id) => ACHIEVEMENT_IDS.includes(id)).length;

  // Close with ESC, lock body scroll while open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => { if (e.key === 'Escape' && escAllowed) onClose(); };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  const isLinked = auth?.user && auth.isAnonymous === false;
  const accountLabel = isLinked ? (auth.user.email || tr('Аккаунт')) : tr('Войти');
  const accountSub = isLinked ? tr('Прогресс сохранён') : tr('Сохрани прогресс');
  const initial = (isLinked ? (auth.user.email || '?')[0] : '?').toUpperCase();

  const handle = (fn) => () => { onClose(); fn(); };

  const onLogout = async () => {
    onClose();
    try {
      await supabase.auth.signOut();
      window.location.reload();
    } catch {
      /* noop */
    }
  };

  return (
    <>
      <div
        className={`menu-backdrop${open ? ' menu-backdrop--open' : ''}`}
        onClick={onClose}
      />
      <aside
        className={`menu${open ? ' menu--open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-hidden={!open}
      >
        <header className="menu__head">
          <h2 className="menu__title">{tr('Меню')}</h2>
          <button
            type="button"
            className="menu__close"
            onClick={onClose}
            onMouseDown={(e) => e.preventDefault()}
            aria-label={tr('Закрыть')}
          >
            <CloseIcon />
          </button>
        </header>

        {/* Account / Auth section — whole row opens the auth modal so the
            user has one obvious place to log in / see their account.
            Скрыто внутри площадок: Яндекс запрещает сторонний вход
            (Google/почта) — там своя строка ниже; в VK игрок уже под своим
            аккаунтом, и предлагать ему второй вход незачем. */}
        {!isEmbedded && (
        <button
          type="button"
          className="menu__user menu__user--btn"
          onClick={isSupabaseConfigured ? handle(onOpenAuth) : undefined}
          onMouseDown={(e) => e.preventDefault()}
          aria-label={accountLabel}
        >
          <div className={`menu__avatar${isLinked ? ' menu__avatar--linked' : ''}`}>
            {isLinked ? initial : <UserIcon />}
          </div>
          <div className="menu__user-meta">
            <div className="menu__user-name" title={accountLabel}>{accountLabel}</div>
            <div className="menu__user-sub">{accountSub}</div>
          </div>
          <div className="menu__balance" title={tr('Монеты')}>
            <CoinIcon />
            <span>{stats.coins || 0}</span>
          </div>
        </button>
        )}

        <nav className="menu__list">
          {isYandex && <YandexAuthRow onClose={onClose} open={open} />}
          {isPlaygama && pgCanLogin() && <PlaygamaAuthRow onClose={onClose} />}
          {/* У каждого пункта свой цвет плитки (tint) — иначе меню читается
              как один серый список, а «премиальным» в нём выглядит только
              магазин. Палитра — в index.css, .menu-item--*. */}
          <MenuItem icon={<ShopIcon />} label={tr('Магазин')} onClick={handle(onOpenShop)} tint="shop" />
          {/* Таблица лидеров есть на обеих площадках: у Яндекса данные даёт
              его API, у VK — наш сервер. Если сервер не настроен, пункт не
              показываем — пустое окно хуже отсутствующего пункта. */}
          {hasLeaderboard && (
            <MenuItem icon={<TrophyIcon />} label={tr('Лучшие игроки')} onClick={handle(onOpenLeaderboard)} tint="rating" />
          )}
          <MenuItem
            icon={<AwardIcon />}
            label={tr('Достижения')}
            badge={unlockedCount > 0 ? unlockedCount : undefined}
            onClick={handle(onOpenAchievements)}
            tint="awards"
          />
          <MenuItem icon={<StatsIcon />} label={tr('Статистика')} onClick={handle(onOpenStats)} tint="stats" />
          <MenuItem icon={<SettingsIcon />} label={tr('Настройки')} onClick={handle(onOpenSettings)} tint="settings" />
          <MenuItem icon={<HelpIcon />} label={tr('Как играть')} onClick={handle(onOpenHelp)} tint="help" />
          <MenuItem icon={<MailIcon />} label={tr('Обратная связь')} onClick={handle(onOpenFeedback)} tint="mail" />
          {isLinked && (
            <MenuItem
              icon={<LogoutIcon />}
              label={tr('Выйти')}
              onClick={onLogout}
              danger
            />
          )}
        </nav>

        <footer className="menu__foot">
          <span className="menu__brand">{tr('Буклица')}</span>
        </footer>
      </aside>
    </>
  );
}

// Yandex-only login row. Login is optional and only via Yandex ID (platform
// rule). Authorized → cloud progress syncs across devices; guests still save
// to their browser. Shows the account name once signed in.

function YandexAuthRow({ onClose, open }) {
  const { showToast, adoptYandexAccount } = useGameContext();
  const [info, setInfo] = useState(null);

  // Спрашиваем у площадки РЕЖИМ игрока (lite или аккаунт). Это чтение, а не
  // авторизация: диалог входа по-прежнему открывается только по нажатию, как
  // требуют правила. Раньше вместо режима смотрели свой флаг в localStorage —
  // и тот, кто вошёл на самой площадке (кнопка «Войти» над «Играть») или на
  // другом устройстве, всё равно видел в меню предложение войти.
  //
  // Спрашиваем на КАЖДОМ открытии меню: на первой загрузке площадка успевает
  // отдать гостя, аккаунт появляется через секунду-другую, и один запрос при
  // монтировании оставлял в меню «Войдите» до перезагрузки страницы.
  useEffect(() => {
    if (!open) return;
    let active = true;
    getPlayerInfo().then((next) => { if (active && next) setInfo(next); });
    return () => { active = false; };
  }, [open]);

  const onLogin = async () => {
    const ok = await openAuth();
    if (ok) {
      // Сливаем гостевой прогресс с тем, что уже лежит на аккаунте. Раньше
      // здесь был cloudSave(stats) — он затирал аккаунт текущим снимком, и
      // игрок, вошедший посреди партии, терял всё, что накопил раньше.
      await adoptYandexAccount();
      const next = await getPlayerInfo();
      setInfo(next);
      showToast?.(tr('Вход выполнен — прогресс объединён с аккаунтом'));
      onClose();
    } else {
      // Failed / declined. Most common in the device "draft preview" where the
      // auth popup has no opener; works in the real published player.
      showToast?.(tr('Не удалось открыть вход. Попробуйте в опубликованной версии.'));
    }
  };

  if (info?.authorized) {
    return (
      <div className="menu-item menu-item--static">
        <span className="menu-item__icon"><UserIcon /></span>
        <span className="menu-item__label">{info.name || tr('Аккаунт')}</span>
      </div>
    );
  }
  // Login offer carries a clear reason (required: "понятный текст, объясняющий
  // причину необходимости авторизации").
  return (
    <button
      type="button"
      className="menu-item menu-item--accent menu-item--login"
      onClick={onLogin}
      onMouseDown={(e) => e.preventDefault()}
    >
      <span className="menu-item__icon"><UserIcon /></span>
      <span className="menu-item__login-body">
        <span className="menu-item__label">{tr('Войти')}</span>
        <span className="menu-item__login-sub">{tr('Сохранить прогресс на всех устройствах')}</span>
      </span>
    </button>
  );
}

// Playgama: гость хранит прогресс в браузере (Safari на iPhone его стирает),
// вошедший — на сервере площадки. Вход только по нажатию.
function PlaygamaAuthRow({ onClose }) {
  const { login, busy } = usePlaygamaLogin();
  const [, bump] = useState(0);
  if (pgIsAuthorized()) {
    return (
      <div className="menu-item menu-item--static">
        <span className="menu-item__icon"><UserIcon /></span>
        <span className="menu-item__label">{pgPlayerName() || tr('Аккаунт')}</span>
      </div>
    );
  }
  const onLogin = async () => {
    if (await login()) { bump((n) => n + 1); onClose(); }
  };
  return (
    <button
      type="button"
      className="menu-item menu-item--accent menu-item--login"
      onClick={onLogin}
      disabled={busy}
      onMouseDown={(e) => e.preventDefault()}
    >
      <span className="menu-item__icon"><UserIcon /></span>
      <span className="menu-item__login-body">
        <span className="menu-item__label">{tr('Войти')}</span>
        <span className="menu-item__login-sub">{tr('Сохранить прогресс на всех устройствах')}</span>
      </span>
    </button>
  );
}

function MenuItem({ icon, label, onClick, accent, danger, badge, tint }) {
  const classes = [
    'menu-item',
    accent && 'menu-item--accent',
    danger && 'menu-item--danger',
    tint && `menu-item--${tint}`
  ].filter(Boolean).join(' ');
  return (
    <button
      type="button"
      className={classes}
      onClick={onClick}
      onMouseDown={(e) => e.preventDefault()}
    >
      <span className="menu-item__icon">{icon}</span>
      <span className="menu-item__label">{label}</span>
      {badge !== undefined && <span className="menu-item__badge">{badge}</span>}
    </button>
  );
}
