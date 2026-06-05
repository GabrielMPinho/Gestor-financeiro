import { Navigate, Route, Routes } from 'react-router-dom'
import { AppLayout } from '../components/layout/AppLayout'
import { AccountsView } from '../views/AccountsView'
import { CategoriesView } from '../views/CategoriesView'
import { DashboardView } from '../views/DashboardView'
import { InvestmentsView } from '../views/InvestmentsView'
import { LoginView } from '../views/LoginView'
import { TransactionsView } from '../views/TransactionsView'

function isAuthenticated() {
  return localStorage.getItem('gestor-financeiro-auth') === 'true'
}

function ProtectedRoute() {
  if (!isAuthenticated()) return <Navigate to="/login" replace />
  return <AppLayout />
}

function GuestRoute() {
  if (isAuthenticated()) return <Navigate to="/dashboard" replace />
  return <LoginView />
}

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<GuestRoute />} />
      <Route path="/" element={<ProtectedRoute />}>
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="dashboard" element={<DashboardView />} />
        <Route path="transactions" element={<TransactionsView />} />
        <Route path="accounts" element={<AccountsView />} />
        <Route path="categories" element={<CategoriesView />} />
        <Route path="investments" element={<InvestmentsView />} />
      </Route>
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  )
}
