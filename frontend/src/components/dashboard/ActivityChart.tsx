import {
  ResponsiveContainer,
  BarChart,
  Bar,
  CartesianGrid,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const data = [
  { day: "Pn", replies: 12 },
  { day: "Wt", replies: 19 },
  { day: "Śr", replies: 15 },
  { day: "Czw", replies: 28 },
  { day: "Pt", replies: 31 },
  { day: "Sob", replies: 17 },
  { day: "Nd", replies: 22 },
];

export default function ActivityChart() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-slate-900">
          Aktywność respondera
        </h2>

        <p className="text-sm text-slate-500">
          Liczba automatycznych odpowiedzi
        </p>
      </div>

      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid stroke="#e5e7eb" vertical={false} />

            <XAxis dataKey="day" />

            <YAxis />

            <Tooltip />

            <Bar
              dataKey="replies"
              fill="#ff6900"
              radius={[8, 8, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}