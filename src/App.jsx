import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import AdminRoute from './components/AdminRoute';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import { AuthProvider } from './context/AuthContext';
import { DataProvider } from './context/DataContext';
import Admin from './pages/Admin';
import AuditLedger from './pages/AuditLedger';
import ClearingHouse from './pages/ClearingHouse';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import LotEntry from './pages/LotEntry';
import Support from './pages/Support';

export default function App() {
  return (
    <AuthProvider>
      <DataProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route element={<ProtectedRoute />}>
              <Route element={<Layout />}>
                <Route index element={<Dashboard />} />
                <Route
                  path="admin"
                  element={
                    <AdminRoute>
                      <Admin />
                    </AdminRoute>
                  }
                />
                <Route path="lots" element={<LotEntry />} />
                <Route path="ledger" element={<AuditLedger />} />
                <Route path="clearing" element={<ClearingHouse />} />
                <Route path="support" element={<Support />} />
                <Route path="registry" element={<Navigate to="/admin" replace />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Route>
            </Route>
            <Route path="*" element={<Navigate to="/login" replace />} />
          </Routes>
        </BrowserRouter>
      </DataProvider>
    </AuthProvider>
  );
}
