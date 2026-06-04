import {
  LayoutDashboard,
  Wallet,
  Receipt,
  Tags,
  PiggyBank,
  Target,
  BarChart3,
} from "lucide-react";

import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <aside className="w-64 h-screen border-r bg-white dark:bg-gray-900">

      <div className="p-6 font-bold text-2xl">
        FinanceAI
      </div>

      <nav className="p-4 flex flex-col gap-2">

        <Link
          to="/dashboard"
          className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition"
        >
          <LayoutDashboard size={18} />
          Dashboard
        </Link>

        <Link
          to="/income"
          className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition"
        >
          <Wallet size={18} />
          Income
        </Link>

        <Link
          to="/expenses"
          className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition"
        >
          <Receipt size={18} />
          Expenses
        </Link>

        <Link
          to="/categories"
          className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition"
        >
          <Tags size={18} />
          Categories
        </Link>

        <Link
          to="/budgets"
          className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition"
        >
          <PiggyBank size={18} />
          Budgets
        </Link>

        <Link
          to="/savings"
          className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition"
        >
          <Target size={18} />
          Savings Goals
        </Link>

        <Link
          to="/analytics"
          className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition"
        >
          <BarChart3 size={18} />
          Analytics
        </Link>

      </nav>
    </aside>
  );
}