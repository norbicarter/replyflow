import AppLayout from "../components/layout/AppLayout";

import StatCard from "../components/dashboard/StatCard";
import ActivityChart from "../components/dashboard/ActivityChart";
import RecentReplies from "../components/dashboard/RecentReplies";
import SystemStatus from "../components/dashboard/SystemStatus";

import {
  Store,
  MessageSquare,
  ShieldAlert,
  Send,
} from "lucide-react";

export default function DashboardPage() {
  return (
    <AppLayout>
      <div className="space-y-8">
        {/* Nagłówek */}
        <div>
          <h1 className="text-4xl font-black text-slate-900">
            Dashboard
          </h1>

          <p className="mt-2 text-slate-500">
            Witaj w MarketHelp Dashboard 👋
          </p>
        </div>

        {/* Karty statystyk */}
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Konta Allegro"
            value="2"
            icon={Store}
            color="orange"
          />

          <StatCard
            title="Responder wiadomości"
            value="ON"
            icon={MessageSquare}
            color="green"
          />

          <StatCard
            title="Responder Dyskusji"
            value="ON"
            icon={ShieldAlert}
            color="green"
          />

          <StatCard
            title="Wysłane odpowiedzi"
            value="1248"
            icon={Send}
            color="blue"
          />
        </div>

        {/* Główna sekcja */}
        <div className="grid gap-6 xl:grid-cols-3">
          {/* Wykres */}
          <div className="xl:col-span-2">
            <ActivityChart />
          </div>

          {/* Status */}
          <SystemStatus />
        </div>

        {/* Historia */}
        <RecentReplies />
      </div>
    </AppLayout>
  );
}