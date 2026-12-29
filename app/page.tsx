export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50">
      <div className="max-w-4xl mx-auto px-4 py-16">
        <h1 className="text-4xl font-bold text-slate-900 mb-4">
          Operațiuni simple pentru IMM-uri
        </h1>
        <p className="text-xl text-slate-600 mb-8">
          Facturare, clienți, sarcini — fără Excel și fără complicații.
        </p>
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-2xl font-semibold mb-4">Începe gratuit</h2>
          <ul className="space-y-2 text-slate-700 mb-6">
            <li>✓ Facturi simple</li>
            <li>✓ Listă clienți</li>
            <li>✓ Note și sarcini</li>
            <li>✓ Mobile friendly</li>
          </ul>
          <button className="bg-indigo-600 text-white px-6 py-3 rounded font-medium">
            Creează cont
          </button>
        </div>
        <p className="mt-8 text-sm text-slate-500">
          MVP — construit pentru nevoile reale ale firmelor mici din România.
        </p>
      </div>
    </main>
  );
}
