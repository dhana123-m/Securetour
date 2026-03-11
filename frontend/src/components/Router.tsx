import { MemberProvider } from '@/integrations';
import { createBrowserRouter, RouterProvider, Navigate, Outlet } from 'react-router-dom';
import { ScrollToTop } from '@/lib/scroll-to-top';
import ErrorPage from '@/integrations/errorHandlers/ErrorPage';
import { MemberProtectedRoute } from '@/components/ui/member-protected-route';
import HomePage from '@/components/pages/HomePage';
import AuthPage from '@/components/pages/AuthPage';
import ProfilePage from '@/components/pages/ProfilePage';
import DashboardPage from '@/components/pages/DashboardPage';
import SOSPage from '@/components/pages/SOSPage';
import ReportScamPage from '@/components/pages/ReportScamPage';
import SafeRoutePage from '@/components/pages/SafeRoutePage';
import ScamAlertsPage from '@/components/pages/ScamAlertsPage';
import EmergencyServicesPage from '@/components/pages/EmergencyServicesPage';
import AIAssistantPage from '@/components/pages/AIAssistantPage';
import SafetyHeatmapPage from '@/components/pages/SafetyHeatmapPage';
import NotificationsPage from '@/components/pages/NotificationsPage';
import SettingsPage from '@/components/pages/SettingsPage';

// Layout component that includes ScrollToTop
function Layout() {
  return (
    <>
      <ScrollToTop />
      <Outlet />
    </>
  );
}

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        element: <HomePage />,
        routeMetadata: {
          pageIdentifier: 'home',
        },
      },
      {
        path: "auth",
        element: <AuthPage />,
        routeMetadata: {
          pageIdentifier: 'auth',
        },
      },
      {
        path: "profile",
        element: (
          <MemberProtectedRoute messageToSignIn="Sign in to access your profile">
            <ProfilePage />
          </MemberProtectedRoute>
        ),
        routeMetadata: {
          pageIdentifier: 'profile',
        },
      },
      {
        path: "dashboard",
        element: (
          <MemberProtectedRoute messageToSignIn="Sign in to access your dashboard">
            <DashboardPage />
          </MemberProtectedRoute>
        ),
        routeMetadata: {
          pageIdentifier: 'dashboard',
        },
      },
      {
        path: "sos",
        element: <SOSPage />,
        routeMetadata: {
          pageIdentifier: 'sos',
        },
      },
      {
        path: "report-scam",
        element: <ReportScamPage />,
        routeMetadata: {
          pageIdentifier: 'report-scam',
        },
      },
      {
        path: "safe-route",
        element: <SafeRoutePage />,
        routeMetadata: {
          pageIdentifier: 'safe-route',
        },
      },
      {
        path: "scam-alerts",
        element: <ScamAlertsPage />,
        routeMetadata: {
          pageIdentifier: 'scam-alerts',
        },
      },
      {
        path: "emergency-services",
        element: <EmergencyServicesPage />,
        routeMetadata: {
          pageIdentifier: 'emergency-services',
        },
      },
      {
        path: "ai-assistant",
        element: <AIAssistantPage />,
        routeMetadata: {
          pageIdentifier: 'ai-assistant',
        },
      },
      {
        path: "safety-heatmap",
        element: <SafetyHeatmapPage />,
        routeMetadata: {
          pageIdentifier: 'safety-heatmap',
        },
      },
      {
        path: "notifications",
        element: <NotificationsPage />,
        routeMetadata: {
          pageIdentifier: 'notifications',
        },
      },
      {
        path: "settings",
        element: <SettingsPage />,
        routeMetadata: {
          pageIdentifier: 'settings',
        },
      },
      {
        path: "*",
        element: <Navigate to="/" replace />,
      },
    ],
  },
], {
  basename: import.meta.env.BASE_NAME,
});

export default function AppRouter() {
  return (
    <MemberProvider>
      <RouterProvider router={router} />
    </MemberProvider>
  );
}
