import { Navigate, Route, Routes } from 'react-router-dom';
import AdminRoute from './AdminRoute.jsx';
import AdminAuditLogsPage from '../pages/admin/AdminAuditLogsPage.jsx';
import AdminDashboardPage from '../pages/admin/AdminDashboardPage.jsx';
import AdminLoginPage from '../pages/admin/AdminLoginPage.jsx';
import AdminUsersPage from '../pages/admin/AdminUsersPage.jsx';
import DashboardLayout from '../components/layout/DashboardLayout.jsx';
import AttendanceHistoryPage from '../pages/attendance/AttendanceHistoryPage.jsx';
import AttendancePage from '../pages/attendance/AttendancePage.jsx';
import DashboardPage from '../pages/dashboard/DashboardPage.jsx';
import LandingPage from '../pages/landing/LandingPage.jsx';
import Login from '../pages/Login.jsx';
import Unauthorized from '../pages/Unauthorized.jsx';
import PaymentDetailsPage from '../pages/payments/PaymentDetailsPage.jsx';
import PaymentHistoryPage from '../pages/payments/PaymentHistoryPage.jsx';
import PayrollConfigurationPage from '../pages/payroll/PayrollConfigurationPage.jsx';
import ReportsPage from '../pages/reports/ReportsPage.jsx';
import SettingsPage from '../pages/settings/SettingsPage.jsx';
import AddWorkerPage from '../pages/workers/AddWorkerPage.jsx';
import EditWorkerPage from '../pages/workers/EditWorkerPage.jsx';
import WorkerListPage from '../pages/workers/WorkerListPage.jsx';
import ProtectedRoute from './ProtectedRoute.jsx';
import ActivateAccount from '../pages/ActivateAccount.jsx';
import ResendActivationPage from '../pages/ResendActivationPage.jsx';
import HoneyNutsPage from '../pages/landing/HoneyNutsPage.jsx';

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/honeynuts" element={<HoneyNutsPage />} />
      <Route path="/login" element={<Login />} />
      <Route path="/activate" element={<ActivateAccount />} />
      <Route path="/resend-activation" element={<ResendActivationPage />} />
      <Route path="/admin/login" element={<AdminLoginPage />} />
      <Route path="/unauthorized" element={<Unauthorized />} />
      <Route element={<AdminRoute />}>
        <Route path="/admin/dashboard" element={<AdminDashboardPage />} />
        <Route path="/admin/audit-logs" element={<AdminAuditLogsPage />} />
        <Route path="/admin/users" element={<AdminUsersPage />} />
      </Route>
      <Route element={<ProtectedRoute />}>
        <Route element={<DashboardLayout />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/workers" element={<WorkerListPage />} />
          <Route path="/employees" element={<WorkerListPage />} />
          <Route path="/workers/add" element={<AddWorkerPage />} />
          <Route path="/workers/edit/:id" element={<EditWorkerPage />} />
          <Route path="/attendance" element={<AttendancePage />} />
          <Route path="/attendance-history" element={<AttendanceHistoryPage />} />
          <Route path="/payment-details" element={<PaymentDetailsPage />} />
          <Route path="/payroll-configuration" element={<PayrollConfigurationPage />} />
          <Route path="/system-configuration" element={<PayrollConfigurationPage />} />
          <Route path="/daily-payments" element={<Navigate to="/payment-details" replace />} />
          <Route path="/weekly-payments" element={<Navigate to="/payment-details" replace />} />
          <Route path="/payroll" element={<Navigate to="/payment-details" replace />} />
          <Route path="/salary" element={<Navigate to="/payment-details" replace />} />
          <Route path="/history" element={<PaymentHistoryPage />} />
          <Route path="/reports" element={<ReportsPage />} />
          <Route path="/settings" element={<SettingsPage />} />
        </Route>
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
