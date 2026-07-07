import {
  CheckCircle2,
  Clock3,
  Server,
  Wifi,
} from "lucide-react";

const items = [
  {
    title: "Połączenie z Allegro",
    value: "Aktywne",
    icon: Wifi,
    color: "text-green-600",
  },
  {
    title: "Scheduler",
    value: "Działa",
    icon: Clock3,
    color: "text-green-600",
  },
  {
    title: "API",
    value: "Online",
    icon: Server,
    color: "text-green-600",
  },
  {
    title: "Ostatnia synchronizacja",
    value: "2 min temu",
    icon: CheckCircle2,
    color: "text-orange-500",
  },
];

export default function SystemStatus() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="mb-6 text-xl font-bold">
        Status systemu
      </h2>

      <div className="space-y-5">
        {items.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <Icon className={item.color} size={20} />

                <span>{item.title}</span>
              </div>

              <span className="font-semibold">
                {item.value}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}