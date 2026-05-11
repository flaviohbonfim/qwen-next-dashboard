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
  return (
    <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-lg font-semibold text-white">
            Receitas vs Despesas
          </h2>
          <p className="text-sm text-slate-400">
            Comparativo mensal do ano atual
          </p>
        </div>
      </div>

      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={chartData}
            margin={{ top: 10, right: 30, left: 20, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
            <XAxis
              dataKey="month"
              stroke="#94a3b8"
              fontSize={12}
            />
            <YAxis
              stroke="#94a3b8"
              fontSize={12}
              tickFormatter={(value) => `R$${(value / 1000).toFixed(0)}k`}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "#1e293b",
                border: "1px solid #334155",
                borderRadius: "8px",
                color: "#f1f5f9",
              }}
              formatter={(value: number) => [`R$ ${value.toLocaleString("pt-BR")}`, ""]}
            />
            <Legend
              wrapperStyle={{ color: "#94a3b8", fontSize: "14px" }}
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
