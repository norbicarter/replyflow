export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Tło */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-orange-50 via-white to-slate-100" />

      <div className="mx-auto grid max-w-7xl gap-16 px-6 py-24 lg:grid-cols-2 lg:items-center">

        {/* Lewa kolumna */}
        <div>

          <span className="inline-flex rounded-full border border-orange-200 bg-orange-100 px-4 py-1 text-sm font-semibold text-orange-600">
            AUTORESPONDER DLA ALLEGRO
          </span>

          <h1 className="mt-8 text-6xl font-black leading-tight text-slate-900">
            Automatyczny
            <span className="block text-orange-500">
              autoresponder
            </span>
            dla sprzedawców Allegro
          </h1>

          <p className="mt-8 max-w-xl text-xl leading-9 text-slate-600">
            Odpowiada automatycznie na wiadomości oraz Dyskusje Allegro.
            Wystarczy zalogować się przez Allegro, wkleić treść odpowiedzi
            i gotowe.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">

            <button className="rounded-xl bg-orange-500 px-7 py-4 font-semibold text-white transition hover:scale-105 hover:bg-orange-600">
              Połącz konto Allegro
            </button>

            <button className="rounded-xl border border-slate-300 bg-white px-7 py-4 font-semibold hover:bg-slate-50">
              Dowiedz się więcej
            </button>

          </div>

        </div>

        {/* Prawa kolumna */}

        <div className="relative">

          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-2xl">

            <div className="mb-8 flex items-center justify-between">

              <div>

                <h3 className="text-xl font-bold">
                  Dashboard
                </h3>

                <p className="text-slate-500">
                  MarketHelp
                </p>

              </div>

              <div className="rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-700">
                Online
              </div>

            </div>

            <div className="grid grid-cols-2 gap-4">

              <div className="rounded-xl bg-slate-50 p-5">
                <div className="text-sm text-slate-500">
                  Konta Allegro
                </div>

                <div className="mt-2 text-3xl font-black">
                  2
                </div>
              </div>

              <div className="rounded-xl bg-slate-50 p-5">
                <div className="text-sm text-slate-500">
                  Odpowiedzi
                </div>

                <div className="mt-2 text-3xl font-black">
                  1248
                </div>
              </div>

              <div className="rounded-xl bg-slate-50 p-5">
                <div className="text-sm text-slate-500">
                  Wiadomości
                </div>

                <div className="mt-3 inline-flex rounded-full bg-green-100 px-3 py-1 text-green-700">
                  Włączone
                </div>
              </div>

              <div className="rounded-xl bg-slate-50 p-5">
                <div className="text-sm text-slate-500">
                  Dyskusje
                </div>

                <div className="mt-3 inline-flex rounded-full bg-green-100 px-3 py-1 text-green-700">
                  Włączone
                </div>
              </div>

            </div>

            <div className="mt-8 rounded-xl bg-slate-50 p-5">

              <div className="mb-3 text-sm text-slate-500">
                Aktywność
              </div>

              <div className="flex h-28 items-end gap-2">

                <div className="h-8 w-6 rounded bg-orange-300"></div>
                <div className="h-14 w-6 rounded bg-orange-400"></div>
                <div className="h-10 w-6 rounded bg-orange-300"></div>
                <div className="h-20 w-6 rounded bg-orange-500"></div>
                <div className="h-16 w-6 rounded bg-orange-400"></div>
                <div className="h-24 w-6 rounded bg-orange-500"></div>
                <div className="h-20 w-6 rounded bg-orange-400"></div>

              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}