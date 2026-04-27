import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 py-6 px-8">
        <h1 className="text-3xl font-bold text-gray-900">De Standaard – Artikeloverzicht</h1>
        <p className="text-gray-500 mt-1">Een selectie van drie artikels over technologie en AI</p>
      </header>

      {/* Navigatie */}
      <nav className="bg-white border-b border-gray-100 px-8 py-3 flex gap-6 text-sm font-medium text-blue-600">
        <Link href="/page1" className="hover:underline">Artikel 1</Link>
        <Link href="/page2" className="hover:underline">Artikel 2</Link>
        <Link href="/page3" className="hover:underline">Artikel 3</Link>
      </nav>

      {/* Artikelkaarten */}
      <section className="max-w-5xl mx-auto px-8 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 flex flex-col justify-between">
          <div>
            <span className="text-xs font-semibold text-blue-500 uppercase tracking-wide">De Technocraat</span>
            <h2 className="text-xl font-bold text-gray-900 mt-2 mb-3">Leidt AI-slop tot de dood van sociale media?</h2>
            <p className="text-gray-600 text-sm">Sociale media stromen vol met AI-gegenereerde video's. Blijven we daar in 2026 naar kijken?</p>
          </div>
          <Link href="/page1" className="mt-6 inline-block bg-blue-600 text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-blue-700 transition">
            Lees artikel →
          </Link>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 flex flex-col justify-between">
          <div>
            <span className="text-xs font-semibold text-blue-500 uppercase tracking-wide">De Helpdesk</span>
            <h2 className="text-xl font-bold text-gray-900 mt-2 mb-3">Vibecoding: maak je eigen games en apps met AI</h2>
            <p className="text-gray-600 text-sm">Met vibecoding maak je in enkele minuten je eigen website of app — zonder te kunnen programmeren.</p>
          </div>
          <Link href="/page2" className="mt-6 inline-block bg-blue-600 text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-blue-700 transition">
            Lees artikel →
          </Link>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 flex flex-col justify-between">
          <div>
            <span className="text-xs font-semibold text-blue-500 uppercase tracking-wide">De Technocraat</span>
            <h2 className="text-xl font-bold text-gray-900 mt-2 mb-3">Was Dario Amodei's verzet het "Ik ben Spartacus!"-moment van Silicon Valley?</h2>
            <p className="text-gray-600 text-sm">Big tech schaart zich achter Anthropic-oprichter Dario Amodei in zijn conflict met minister Hegseth.</p>
          </div>
          <Link href="/page3" className="mt-6 inline-block bg-blue-600 text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-blue-700 transition">
            Lees artikel →
          </Link>
        </div>

      </section>

      {/* Footer */}
      <footer className="text-center text-gray-400 text-sm py-8 border-t border-gray-200">
        © 2026 De Standaard – Schoolproject UX/UI
      </footer>
    </main>
  );
}