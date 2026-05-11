"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { useTheme } from "@/app/providers";

const chartData = [
  { month: "Jan", receita: 12000, despesa: 8500 },
  { month: "Fev", receita: 14500, despesa: 9200 },
  { month: "Mar", receita: 11800, despesa: 10100 },
  { month: "Abr", receita: 16200, despesa: 9800 },
  { month: "Mai", receita: 15800, despesa: 11200 },
  { month: "Jun", receita: 18400, despesa: 12300 },
  { month: "Jul", receita: 17500, despesa: 10800 },
  { month: "Ago", receita: 19200, despesa: 11500 },
  { month: "Set", receita: 16800, despesa: 12100 },
  { month: "Out", receita: 20100, despesa: 13200 },
  { month: "Nov", receita: 18900, despesa: 11800 },
  { month: "Dez", receita: 22500, despesa: 14500 },
];

export default function RevenueChart() {
  const { chartColors } = useTheme();

  return (
    <div className="bg-white dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/50 rounded-xl p-4 md:p-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 md:mb-6 gap-2">
        <div>
          <h2 className="text-base md:text-lg font-semibold text-slate-900 dark:text-white">
            Receitas vs Despesas
          </h2>
          <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400">
            Comparativo mensal do ano atual
          </p>
        </div>
      </div>

      <div className="h-64 md:h-80">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={chartData}
            margin={{ top: 5, right: 10, left: 0, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke={chartColors.grid} />
            <XAxis
              dataKey="month"
              stroke={chartColors.axis}
              fontSize={10}
            />
            <YAxis
              stroke={chartColors.axis}
              fontSize={10}
              tickFormatter={(value) => `R$${(value / 1000).toFixed(0)}k`}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: chartColors.tooltipBg,
                border: `1px solid ${chartColors.tooltipBorder}`,
                borderRadius: "8px",
                color: chartColors.tooltipText,
                fontSize: "12px"
              }}
              formatter={(value: number) => [`R$ ${value.toLocaleString("pt-BR")}`, ""]}
            />
            <Legend
              wrapperStyle={{ color: chartColors.legend, fontSize: "12px" }}
            />
            <Bar
              dataKey="receita"
              fill="#3b82f6"
              radius={[4, 4, 0, 0]}
              name="Receitas"
            />
            <Bar
              dataKey="despesa"
              fill="#ef4444"
              radius={[4, 4, 0, 0]}
              name="Despesas"
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
