import { BrowserRouter, Routes, Route } from "react-router-dom";

import HomePage from "./components/pages/HomePage";
import DashboardPage from "./components/pages/DashboardPage";
import ReportScamPage from "./components/pages/ReportScamPage";
import ProfilePage from "./components/pages/ProfilePage";
import AuthPage from "./components/pages/AuthPage";
import SOSPage from "./components/pages/SOSPage";
import ScamAlertsPage from "./components/pages/ScamAlertsPage";
import SafeRoutePage from "./components/pages/SafeRoutePage";
import EmergencyServicesPage from "./components/pages/EmergencyServicesPage";
import AIAssistantPage from "./components/pages/AIAssistantPage";
import SafetyHeatmapPage from "./components/pages/SafetyHeatmapPage";
import NotificationsPage from "./components/pages/NotificationsPage";
import SettingsPage from "./components/pages/SettingsPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/report-scam" element={<ReportScamPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/auth" element={<AuthPage />} />
        <Route path="/sos" element={<SOSPage />} />
        <Route path="/scam-alerts" element={<ScamAlertsPage />} />
        <Route path="/safe-route" element={<SafeRoutePage />} />
        <Route path="/emergency-services" element={<EmergencyServicesPage />} />
        <Route path="/ai-assistant" element={<AIAssistantPage />} />
        <Route path="/safety-heatmap" element={<SafetyHeatmapPage />} />
        <Route path="/notifications" element={<NotificationsPage />} />
        <Route path="/settings" element={<SettingsPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;