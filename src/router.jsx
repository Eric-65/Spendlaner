import { createBrowserRouter } from 'react-router';
import Home from './pages/Home.jsx';
import NotFound from './pages/NotFound.jsx';

// Dashboard routes are code-split so the marketing page stays light.
const page = (load) => () => load().then((m) => ({ Component: m.default }));

export const router = createBrowserRouter([
  { path: '/', element: <Home /> },
  { path: '/app/connect', lazy: page(() => import('./pages/app/Connect.jsx')) },
  {
    path: '/app',
    lazy: page(() => import('./pages/app/AppShell.jsx')),
    children: [
      { index: true, lazy: page(() => import('./pages/app/Overview.jsx')) },
      { path: 'agents', lazy: page(() => import('./pages/app/Agents.jsx')) },
      { path: 'approvals', lazy: page(() => import('./pages/app/Approvals.jsx')) },
      { path: 'crews', lazy: page(() => import('./pages/app/Crews.jsx')) },
      { path: 'activity', lazy: page(() => import('./pages/app/Activity.jsx')) },
      { path: 'developers', lazy: page(() => import('./pages/app/Developers.jsx')) },
      { path: 'settings', lazy: page(() => import('./pages/app/Settings.jsx')) },
    ],
  },
  { path: '*', element: <NotFound /> },
]);
