import SummaryCards from "@/components/SummaryCards";
import RevenueChart from "@/components/RevenueChart";

export default function DashboardPage() {
  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          Visão Geral
        </h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1">
          Resumo financeiro do mês atual
        </p>
      </div>
      <SummaryCards />
      <RevenueChart />
    </div>
  );
}
