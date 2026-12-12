import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AdminGuard } from './components/AdminLayout';
import { LoginPage } from './pages/LoginPage';
import { OverviewPage } from './pages/OverviewPage';
import { ReportsPage } from './pages/ReportsPage';
import { AutomationsPage } from './pages/AutomationsPage';
import { AuthoritiesPage } from './pages/AuthoritiesPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route element={<AdminGuard />}>
          <Route path="/" element={<OverviewPage />} />
          <Route path="/reports" element={<ReportsPage />} />
          <Route path="/automations" element={<AutomationsPage />} />
          <Route path="/authorities" element={<AuthoritiesPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
