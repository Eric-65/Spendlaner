import { createBrowserRouter } from 'react-router';
import Home from './pages/Home.jsx';
import NotFound from './pages/NotFound.jsx';
import AppShell from './pages/app/AppShell.jsx';
import Connect from './pages/app/Connect.jsx';
import Overview from './pages/app/Overview.jsx';
import Agents from './pages/app/Agents.jsx';
import Approvals from './pages/app/Approvals.jsx';
import Crews from './pages/app/Crews.jsx';
import Activity from './pages/app/Activity.jsx';
import Developers from './pages/app/Developers.jsx';
import Settings from './pages/app/Settings.jsx';

export const router = createBrowserRouter([
  { path: '/', element: <Home /> },
  { path: '/app/connect', element: <Connect /> },
  {
    path: '/app',
    element: <AppShell />,
    children: [
      { index: true, element: <Overview /> },
      { path: 'agents', element: <Agents /> },
      { path: 'approvals', element: <Approvals /> },
      { path: 'crews', element: <Crews /> },
      { path: 'activity', element: <Activity /> },
      { path: 'developers', element: <Developers /> },
      { path: 'settings', element: <Settings /> },
    ],
  },
  { path: '*', element: <NotFound /> },
]);
