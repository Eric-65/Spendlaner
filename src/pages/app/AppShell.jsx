import { useEffect } from 'react';
import { Link, NavLink, Outlet } from 'react-router';
import { useTheme } from '../../hooks/useTheme.js';
import s from './app.module.css';

const links = [
  ['/app', 'Overview'],
  ['/app/agents', 'Agents and lanes'],
  ['/app/approvals', 'Approvals'],
  ['/app/crews', 'Crew budgets'],
  ['/app/activity', 'Activity'],
  ['/app/developers', 'Developers'],
  ['/app/settings', 'Settings'],
];

export default function AppShell() {
  const [theme, setTheme] = useTheme();

  // Keep the page background in step with the dashboard theme.
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    return () => delete document.documentElement.dataset.theme;
  }, [theme]);

  return (
    <div className={s.shell} data-theme={theme}>
      <a href="#app-main" className="skip-link">
        Skip to content
      </a>
      <aside className={s.side}>
        <div className={s.brandRow}>
          <Link to="/" className={s.brand} viewTransition>
            Spendlaner
          </Link>
          <span className={s.netBadge} title="All data on this dashboard is mock testnet data">
            Testnet · mock data
          </span>
        </div>
        <nav aria-label="Dashboard">
          <ul className={s.navList}>
            {links.map(([to, label]) => (
              <li key={to}>
                <NavLink to={to} end={to === '/app'} viewTransition className={s.navLink}>
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <button
          type="button"
          className={s.themeBtn}
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
        >
          {theme === 'dark' ? 'Light mode' : 'Dark mode'}
        </button>
      </aside>
      <main id="app-main" className={s.main}>
        <Outlet context={{ theme, setTheme }} />
      </main>
    </div>
  );
}
