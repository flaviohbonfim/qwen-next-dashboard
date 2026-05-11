"use client";

import {
  LayoutDashboard,
  Wallet,
  TrendingUp,
  TrendingDown,
  Settings,
  BarChart3,
  ChevronsLeft,
  ChevronsRight,
} from "lucide-react";

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

const menuItems = [
  { icon: LayoutDashboard, label: "Dashboard", active: true },
  { icon: Wallet, label: "Transações", active: false },
  { icon: TrendingUp, label: "Investimentos", active: false },
  { icon: TrendingDown, label: "Orçamentos", active: false },
  { icon: BarChart3, label: "Relatórios", active: false },
  { icon: Settings, label: "Configurações", active: false },
];

export default function Sidebar({ collapsed, onToggle }: SidebarProps) {
  return (
    <aside
      className="dark:bg-sidebar border-r border-slate-200 dark:border-slate-700/50 flex flex-col transition-all duration-300 ease-in-out"
      style={{ width: collapsed ? 64 : 256 }}
    >
      <div className="p-4 border-b border-slate-200 dark:border-slate-700/50">
        <div className="flex items-center gap-3">
          <button
            onClick={onToggle}
            className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors flex-shrink-0"
          >
            {collapsed ? (
              <ChevronsRight className="w-5 h-5 text-slate-500 dark:text-slate-400" />
            ) : (
              <ChevronsLeft className="w-5 h-5 text-slate-500 dark:text-slate-400" />
            )}
          </button>
          {!collapsed && (
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-600 rounded-lg">
                <BarChart3 className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="font-bold text-slate-900 dark:text-white text-lg">
                  Finance
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Dashboard
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      <nav className="flex-1 p-3 space-y-1">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.label}
              className={`w-full flex items-center ${
                collapsed ? "justify-center px-2" : "gap-3 px-4"
              } py-3 rounded-lg text-sm font-medium transition-colors ${
                item.active
                  ? "bg-sidebar-active text-white"
                  : "text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-sidebar-hover"
              }`}
            >
              <Icon className="w-5 h-5 flex-shrink-0" />
              {!collapsed && <span>{item.label}</span>}
            </button>
          );
        })}
      </nav>

      {!collapsed && (
        <div className="p-4 border-t border-slate-200 dark:border-slate-700/50">
          <p className="text-xs text-slate-400 dark:text-slate-500 text-center">
            Finance Dashboard v1.0
          </p>
        </div>
      )}
    </aside>
  );
}
