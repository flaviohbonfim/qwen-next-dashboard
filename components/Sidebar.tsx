import {
  LayoutDashboard,
  Wallet,
  TrendingUp,
  TrendingDown,
  Settings,
  BarChart3,
} from "lucide-react";

const menuItems = [
  { icon: LayoutDashboard, label: "Dashboard", active: true },
  { icon: Wallet, label: "Transações", active: false },
  { icon: TrendingUp, label: "Investimentos", active: false },
  { icon: TrendingDown, label: "Orçamentos", active: false },
  { icon: BarChart3, label: "Relatórios", active: false },
  { icon: Settings, label: "Configurações", active: false },
];

export default function Sidebar() {
  return (
    <aside className="w-64 bg-sidebar-light dark:bg-sidebar border-r border-slate-200 dark:border-slate-700/50 flex flex-col">
      <div className="p-6 border-b border-slate-200 dark:border-slate-700/50">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-blue-600 rounded-lg">
            <BarChart3 className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="font-bold text-slate-900 dark:text-white text-lg">Finance</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">Dashboard</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-1">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.label}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                item.active
                  ? "bg-sidebar-active text-white"
                  : "text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-sidebar-hover"
              }`}
            >
              <Icon className="w-5 h-5" />
              {item.label}
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-200 dark:border-slate-700/50">
        <p className="text-xs text-slate-400 dark:text-slate-500 text-center">
          Finance Dashboard v1.0
        </p>
      </div>
    </aside>
  );
}
