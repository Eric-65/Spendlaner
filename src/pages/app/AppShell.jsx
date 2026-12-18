import { NavLink, Outlet } from 'react-router';

const links = [
  ['/app', 'Overview'],
  ['/app/agents', 'Agents and lanes'],
  ['/app/approvals', 'Approvals'],
  ['/app/crews', 'Crew budgets'],
  ['/app/activity', 'Activity'],
  ['/app/developers', 'Developers'],
  ['/app/settings', 'Settings'],
];

// Dashboard shell. Unstyled until the design read is approved.
export default function AppShell() {
  return (
    <div>
      <nav aria-label="Dashboard">
        <ul>
          {links.map(([to, label]) => (
            <li key={to}>
              <NavLink to={to} end={to === '/app'}>
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
      <main>
        <Outlet />
      </main>
    </div>
  );
}
