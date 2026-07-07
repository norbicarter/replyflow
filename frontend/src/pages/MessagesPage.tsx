import AppLayout from "../components/layout/AppLayout";

import SectionCard from "../components/forms/SectionCard";
import SelectField from "../components/forms/SelectField";
import CheckboxField from "../components/forms/CheckboxField";
import TextareaField from "../components/forms/TextareaField";

export default function MessagesPage() {
  return (
    <AppLayout>
      <div className="mx-auto max-w-5xl space-y-8">

        <div>
          <h1 className="text-4xl font-black text-slate-900">
            Responder wiadomości
          </h1>

          <p className="mt-2 text-slate-500">
            Skonfiguruj automatyczne odpowiedzi dla nowych wiadomości Allegro.
          </p>
        </div>

        <SectionCard
          title="Ustawienia respondera"
          description="Podstawowa konfiguracja działania automatycznych odpowiedzi."
        >
          <div className="grid gap-6 md:grid-cols-2">

            <SelectField
              label="Sprawdzaj nowe wiadomości co"
              options={[
                "1 minuta",
                "5 minut",
                "10 minut",
                "15 minut",
              ]}
            />

            <SelectField
              label="Wyślij odpowiedź po"
              options={[
                "0 minut",
                "1 minuta",
                "5 minut",
                "10 minut",
              ]}
            />

            <SelectField
              label="Nie odpowiadaj na wiadomości starsze niż"
              options={[
                "24 godziny",
                "48 godzin",
                "72 godziny",
              ]}
            />

            <SelectField
              label="Maksymalna liczba odpowiedzi"
              options={[
                "1",
                "2",
                "3",
              ]}
            />

          </div>
        </SectionCard>

        <SectionCard
          title="Dodatkowe opcje"
        >

          <div className="space-y-4">

            <CheckboxField
              label="Odpowiadaj tylko raz"
              defaultChecked
            />

            <CheckboxField
              label="Nie odpowiadaj jeśli sprzedawca już odpisał"
              defaultChecked
            />

            <CheckboxField
              label="Ignoruj duplikaty"
              defaultChecked
            />

            <CheckboxField
              label="Nie odpowiadaj na wiadomości z załącznikami"
            />

            <CheckboxField
              label="Aktywne tylko poza godzinami pracy"
            />

          </div>

        </SectionCard>

        <SectionCard
          title="Treść wiadomości"
        >

          <TextareaField
            label="Treść autorespondera"
            value={`Witamy,

Dziękujemy za wiadomość.

Odpowiemy na nią jak najszybciej.

Pozdrawiamy

{{login}}`}
          />

          <div className="mt-6">

            <p className="mb-3 font-semibold">
              Dostępne zmienne
            </p>

            <div className="flex flex-wrap gap-3">

              <span className="rounded-full bg-orange-100 px-4 py-2 text-orange-600">
                {"{{login}}"}
              </span>

              <span className="rounded-full bg-orange-100 px-4 py-2 text-orange-600">
                {"{{data}}"}
              </span>

              <span className="rounded-full bg-orange-100 px-4 py-2 text-orange-600">
                {"{{godzina}}"}
              </span>

            </div>

          </div>

        </SectionCard>

        <div className="flex justify-end">

          <button className="rounded-xl bg-orange-500 px-8 py-4 font-semibold text-white transition hover:bg-orange-600">
            Zapisz ustawienia
          </button>

        </div>

      </div>
    </AppLayout>
  );
}