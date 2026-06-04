import { Routes, Route } from "react-router-dom";

import Login from "./pages/Auth/Login";
import Dashboard from "./pages/Dashboard/Dashboard";

import IncomePage from "./pages/Income/IncomePage";
import ExpensesPage from "./pages/Expenses/ExpensesPage";
import CategoriesPage from "./pages/Categories/CategoriesPage";

import BudgetsPage from "./pages/Budgets/BudgetsPage";
import SavingsPage from "./pages/Savings/SavingsPage";

import AnalyticsPage from "./pages/Analytics/AnalyticsPage";

export default function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={<Login />}
      />

      <Route
        path="/dashboard"
        element={<Dashboard />}
      />

      <Route
        path="/income"
        element={<IncomePage />}
      />

      <Route
        path="/expenses"
        element={<ExpensesPage />}
      />

      <Route
        path="/categories"
        element={<CategoriesPage />}
      />

      <Route
        path="/budgets"
        element={<BudgetsPage />}
      />

      <Route
        path="/savings"
        element={<SavingsPage />}
      />

      <Route
        path="/analytics"
        element={<AnalyticsPage />}
      />
    </Routes>
  );
}