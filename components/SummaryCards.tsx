import { TrendingUp, TrendingDown, Wallet } from "lucide-react";

interface SummaryCardProps {
  title: string;
  value: string;
  icon: React.ElementType;
  trend?: "up" | "down";
  trendValue?: string;
  color: string;
}

function CardComponent({
  title,
  value,
  icon: Icon,
  trend,
  trendValue,
  color,
}: SummaryCardProps) {
  return (
    <div className="bg-white dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/50 rounded-xl p-4 md:p-6 hover:border-slate-300 dark:hover:border-slate-600/50 transition-colors">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-slate-500 dark:text-slate-400">{title}</p>
          <p className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white mt-2">{value}</p>
          {trend && trendValue && (
            <div
              className={`flex items-center gap-1 mt-2 text-sm ${
                trend === "up" ? "text-emerald-400" : "text-red-400"
              }`}
            >
              {trend === "up" ? (
                <TrendingUp className="w-4 h-4" />
              ) : (
                <TrendingDown className="w-4 h-4" />
              )}
              <span className="text-xs md:text-sm">{trendValue}</span>
            </div>
          )}
        </div>
        <div
          className={`p-2 md:p-3 rounded-lg ${color}`}
        >
          <Icon className="w-5 h-5 md:w-6 md:h-6 text-white" />
        </div>
      </div>
    </div>
  );
}

export default function SummaryCards() {
  const cards = [
    {
      title: "Saldo Total",
      value: "R$ 45.890,00",
      icon: Wallet,
      trend: "up" as const,
      trendValue: "+12.5% este mês",
      color: "bg-blue-600",
    },
    {
      title: "Receitas",
      value: "R$ 18.450,00",
      icon: TrendingUp,
      trend: "up" as const,
      trendValue: "+8.2% este mês",
      color: "bg-emerald-600",
    },
    {
      title: "Despesas",
      value: "R$ 12.340,00",
      icon: TrendingDown,
      trend: "down" as const,
      trendValue: "+3.1% este mês",
      color: "bg-red-600",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
      {cards.map((card) => (
        <CardComponent key={card.title} {...card} />
      ))}
    </div>
  );
}
