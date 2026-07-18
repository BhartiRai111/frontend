import { Navigate, Route, Routes } from "react-router-dom";
import { DashboardLayout } from "../layouts/DashboardLayout";
import { ProtectedRoute } from "./ProtectedRoute";

import { LoginPage } from "../pages/auth/LoginPage";
import { RegisterPage } from "../pages/auth/RegisterPage";
import { DashboardPage } from "../pages/dashboard/DashboardPage";
import { PurchasePage } from "../pages/purchase/PurchasePage";
import { SalesPage } from "../pages/sales/SalesPage";
import { AccountPage } from "../pages/account/AccountPage";
import { MasterPage } from "../pages/master/MasterPage";
import { UtilityPage } from "../pages/utility/UtilityPage";

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      <Route
        element={
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/purchase" element={<PurchasePage />} />
        <Route path="/sales" element={<SalesPage />} />
        <Route path="/account" element={<AccountPage />} />
        <Route path="/master" element={<MasterPage />} />
        <Route path="/utility" element={<UtilityPage />} />
        <Route path="/settings" element={<Navigate to="/dashboard" replace />} />
      </Route>

      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}

export default AppRoutes;
