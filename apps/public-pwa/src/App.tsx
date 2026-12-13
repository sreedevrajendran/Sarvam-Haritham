import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { LanguageProvider } from './lib/i18n';
import { ThemeProvider } from './lib/theme';
import { AuthProvider } from './lib/auth';
import { LocationProvider } from './lib/location';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { MapPage } from './pages/MapPage';
import { ReportPage } from './pages/ReportPage';
import { RegionsPage } from './pages/RegionsPage';
import { ReportDetailPage } from './pages/ReportDetailPage';
import { MyReportsPage } from './pages/MyReportsPage';
import { SettingsPage } from './pages/SettingsPage';
import { LoginPage } from './pages/LoginPage';
import { DistrictCasesPage } from './pages/DistrictCasesPage';
import { SightingsPage } from './pages/SightingsPage';

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <AuthProvider>
          <LocationProvider>
            <BrowserRouter>
              <Layout>
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/home" element={<Navigate to="/" replace />} />
                  <Route path="/map" element={<MapPage />} />
                  <Route path="/report" element={<ReportPage />} />
                  <Route path="/report/:id" element={<ReportDetailPage />} />
                  <Route path="/segregate" element={<Navigate to="/" replace />} />
                  <Route path="/regions" element={<RegionsPage />} />
                  <Route path="/my-reports" element={<MyReportsPage />} />
                  <Route path="/cases" element={<DistrictCasesPage />} />
                  <Route path="/sightings" element={<SightingsPage />} />
                  <Route path="/settings" element={<SettingsPage />} />
                  <Route path="/login" element={<LoginPage />} />
                </Routes>
              </Layout>
            </BrowserRouter>
          </LocationProvider>
        </AuthProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}
