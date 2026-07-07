import AppLayout from "../components/layout/AppLayout";

export default function MessagesPage() {
  return (
    <AppLayout>
      <h1 className="text-4xl font-black text-slate-900">Wiadomości</h1>
      <p className="mt-2 text-slate-500">
        Tutaj będzie konfiguracja autorespondera wiadomości.
      </p>
    </AppLayout>
  );
}