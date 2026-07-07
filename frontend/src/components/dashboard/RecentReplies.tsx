const replies = [
  {
    date: "07.07.2026",
    customer: "jan_kowalski",
    type: "Wiadomość",
    status: "Wysłano",
  },
  {
    date: "07.07.2026",
    customer: "anna89",
    type: "Dyskusja",
    status: "Wysłano",
  },
  {
    date: "06.07.2026",
    customer: "sklep123",
    type: "Wiadomość",
    status: "Wysłano",
  },
];

export default function RecentReplies() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="mb-6 text-xl font-bold text-slate-900">
        Ostatnie odpowiedzi
      </h2>

      <table className="w-full text-left">
        <thead>
          <tr className="border-b border-slate-200 text-slate-500">
            <th className="pb-3">Data</th>
            <th className="pb-3">Klient</th>
            <th className="pb-3">Typ</th>
            <th className="pb-3">Status</th>
          </tr>
        </thead>

        <tbody>
          {replies.map((reply, index) => (
            <tr key={index} className="border-b border-slate-100">
              <td className="py-4">{reply.date}</td>
              <td>{reply.customer}</td>
              <td>{reply.type}</td>
              <td>
                <span className="rounded-full bg-green-100 px-3 py-1 text-sm text-green-700">
                  {reply.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}