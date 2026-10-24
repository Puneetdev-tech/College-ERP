import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { StoreProvider, useStore } from "./context/StoreContext";

// Keep initial entry pages eager for instant first-paint
import Login from "./pages/login";
import ForgotPassword from "./pages/ForgotPassword";
import VerifyOTP from "./pages/VerifyOTP";
import ResetPassword from "./pages/ResetPassword";
import AccessDenied from "./pages/AccessDenied";

// Lazy-load dashboard and heavy subpages to drastically reduce initial bundle
const Dashboard = lazy(() => import("./pages/dashboard"));
const Inventory = lazy(() => import("./pages/Inventory"));
const DepartmentInventory = lazy(() => import("./pages/DepartmentInventory"));
const InventoryTable = lazy(() => import("./pages/InventoryTable"));
const PlaceOrder = lazy(() => import("./pages/PlaceOrder"));
const ReceiveOrder = lazy(() => import("./pages/ReceiveOrder"));
const IssueStock = lazy(() => import("./pages/IssueStock"));
const Analytics = lazy(() => import("./pages/Analytics"));
const Reports = lazy(() => import("./pages/Reports"));
const Notifications = lazy(() => import("./pages/Notifications"));
const UserManagement = lazy(() => import("./pages/UserManagement"));
const Settings = lazy(() => import("./pages/Settings"));
const Maintenance = lazy(() => import("./pages/Maintenance"));
const LegacyInventory = lazy(() => import("./pages/LegacyInventory"));
const LegacySanitaryInventory = lazy(() => import("./pages/LegacySanitaryInventory"));
const LegacyElectricalInventory = lazy(() => import("./pages/LegacyElectricalInventory"));
const StockAdjustment = lazy(() => import("./pages/StockAdjustment"));

function PageLoadingSpinner() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 dark:bg-slate-900 transition-colors">
      <div className="relative flex items-center justify-center">
        <div className="w-12 h-12 rounded-full border-4 border-indigo-200 dark:border-indigo-900 border-t-indigo-600 dark:border-t-indigo-400 animate-spin" />
        <div className="absolute w-6 h-6 rounded-full bg-indigo-600/20 dark:bg-indigo-400/20 animate-ping" />
      </div>
      <p className="mt-4 text-xs font-semibold tracking-wider uppercase text-slate-500 dark:text-slate-400">
        Loading...
      </p>
    </div>
  );
}

function ProtectedRoute({ children, requiredPermission }) {
  const { currentUser } = useStore();

  if (!currentUser) {
    return <Navigate to="/" replace />;
  }

  if (requiredPermission && !currentUser.permissions?.includes(requiredPermission)) {
    return <AccessDenied />;
  }

  return children;
}

function App() {
  return (
    <StoreProvider>
      <BrowserRouter>
        <Suspense fallback={<PageLoadingSpinner />}>
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Login />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/verify-otp" element={<VerifyOTP />} />
            <Route path="/reset-password" element={<ResetPassword />} />

            {/* Protected Routes */}
            <Route path="/dashboard" element={<ProtectedRoute requiredPermission="Dashboard"><Dashboard /></ProtectedRoute>} />
            <Route path="/inventory" element={<ProtectedRoute requiredPermission="Inventory"><Inventory /></ProtectedRoute>} />
            <Route path="/inventory/:department" element={<ProtectedRoute requiredPermission="Inventory"><DepartmentInventory /></ProtectedRoute>} />
            <Route path="/inventory/items" element={<ProtectedRoute requiredPermission="Inventory"><InventoryTable /></ProtectedRoute>} />
            <Route path="/inventory/legacy" element={<ProtectedRoute requiredPermission="Inventory"><LegacyInventory /></ProtectedRoute>} />
            <Route path="/inventory/legacy-sanitary" element={<ProtectedRoute requiredPermission="Inventory"><LegacySanitaryInventory /></ProtectedRoute>} />
            <Route path="/inventory/legacy-electrical" element={<ProtectedRoute requiredPermission="Inventory"><LegacyElectricalInventory /></ProtectedRoute>} />
            <Route path="/stock-adjust" element={<ProtectedRoute requiredPermission="Stock Adjustment"><StockAdjustment /></ProtectedRoute>} />
            <Route path="/place-order" element={<ProtectedRoute requiredPermission="Place Order"><PlaceOrder /></ProtectedRoute>} />
            <Route path="/receive-order" element={<ProtectedRoute requiredPermission="Receive Order"><ReceiveOrder /></ProtectedRoute>} />
            <Route path="/issue-stock" element={<ProtectedRoute requiredPermission="Issue Stock"><IssueStock /></ProtectedRoute>} />
            <Route path="/analytics" element={<ProtectedRoute requiredPermission="Analytics"><Analytics /></ProtectedRoute>} />
            <Route path="/reports" element={<ProtectedRoute requiredPermission="Reports"><Reports /></ProtectedRoute>} />
            <Route path="/notifications" element={<ProtectedRoute requiredPermission="Notifications"><Notifications /></ProtectedRoute>} />
            <Route path="/users" element={<ProtectedRoute requiredPermission="Users"><UserManagement /></ProtectedRoute>} />
            <Route path="/settings" element={<ProtectedRoute requiredPermission="Settings"><Settings /></ProtectedRoute>} />
            <Route path="/maintenance" element={<ProtectedRoute requiredPermission="Maintenance"><Maintenance /></ProtectedRoute>} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </StoreProvider>
  );
}

export default App;