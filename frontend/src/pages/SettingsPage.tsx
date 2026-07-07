import AppLayout from "../components/layout/AppLayout";

export default function SettingsPage() {
  return (
    <AppLayout>
      <h1 className="text-4xl font-black text-slate-900">
        Ustawienia
      </h1>

      <p className="mt-2 text-slate-500">
        Tutaj będzie konfiguracja aplikacji.
      </p>
    </AppLayout>
  );
}