import { authOptions } from "@/lib/auth";
import { getServerSession } from "next-auth";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import SummaryCards from "@/components/SummaryCards";
import RevenueChart from "@/components/RevenueChart";

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);

  return (
    <div className="flex h-screen bg-slate-50 dark:bg-slate-950">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header user={session?.user} />
        <main className="flex-1 overflow-y-auto p-6">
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
        </main>
      </div>
    </div>
  );
}
