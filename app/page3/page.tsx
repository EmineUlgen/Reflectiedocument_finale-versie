import Link from "next/link";

export default function Page3() {
  return (
    <main className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 py-6 px-8">
        <h1 className="text-3xl font-bold text-gray-900">De Standaard – Artikeloverzicht</h1>
      </header>
      <nav className="bg-white border-b border-gray-100 px-8 py-3 flex gap-6 text-sm font-medium text-blue-600">
        <Link href="/" className="hover:underline">Home</Link>
        <Link href="/page1" className="hover:underline">Artikel 1</Link>
        <Link href="/page2" className="hover:underline">Artikel 2</Link>
        <Link href="/page3" className="hover:underline">Artikel 3</Link>
      </nav>

      <article className="max-w-2xl mx-auto px-8 py-12">
        <span className="text-xs font-semibold text-blue-500 uppercase tracking-wide">De Technocraat</span>
        <h1 className="text-3xl font-bold text-gray-900 mt-2 mb-2">Was het verzet van Dario Amodei het "Ik ben Spartacus!"-moment van Silicon Valley?</h1>
        <p className="text-gray-400 text-sm mb-8">Dominique Deckmyn – 13 maart 2026</p>

        <div className="prose prose-gray max-w-none text-gray-700 leading-relaxed space-y-5">
          <p>Big tech schaarde zich deze week haast eenstemmig achter Dario Amodei, de bevlogen en tegendraadse oprichter van Anthropic die de confrontatie met Maga aandurft.</p>
          <p>De strafmaatregel die minister Pete Hegseth Anthropic oplegt, namelijk het uitroepen tot "risico voor de toeleveringsketen", creëert een cultuur van dwang, medeplichtigheid en stilte. Dat staat in een document dat indirect ondertekend is door Amazon, Google en Apple.</p>
          <p>Is dit nu het "Ik ben Spartacus!"-moment van Silicon Valley? Nee, daarvoor is het allemaal veel te voorzichtig. Chamber of Progress argumenteert vooral dat Anthropics recht op vrije meningsuiting wordt geschonden.</p>
          <p>Heeft big tech deze week echt een bocht genomen? Waarschijnlijk wel. Of dat is vanwege het inspirerende voorbeeld van Amodei, of omdat ze voelen dat de politieke wind stil aan van richting verandert.</p>
          <p>Wanneer deze CEO's zich in het verleden van hun progressiefste kant lieten zien, was dat zelden vanuit een diepe overtuiging. Het was eerder omdat veel van hun waardevolste werknemers dat op prijs stellen.</p>
          <p>Tegenwoordig hebben de werknemers van Silicon Valley veel minder in de pap te brokken. Met één uitzondering: de paar honderd AI-experts die de meest geavanceerde LLM's kunnen bouwen. Die zijn zo in trek dat ze wél nog de luxe hebben om volgens hun overtuiging te handelen.</p>
          <p>Daarom is het waarschijnlijk geen toeval dat de technologiebedrijven net nu beslissen hun rug te rechten: Amodei neemt heel nadrukkelijk en moedig een ethisch standpunt in over AI. Dat is bij die topontwikkelaars erg goed ontvangen.</p>
        </div>

        <div className="mt-10 pt-6 border-t border-gray-200 flex gap-4">
          <Link href="/page1" className="bg-blue-600 text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-blue-700 transition">
            Eerste artikel →
          </Link>
          <Link href="/" className="text-blue-600 text-sm font-medium px-4 py-2 rounded-lg border border-blue-200 hover:bg-blue-50 transition">
            ← Terug naar home
          </Link>
        </div>
      </article>

      <footer className="text-center text-gray-400 text-sm py-8 border-t border-gray-200">
        © 2026 De Standaard – Schoolproject UX/UI
      </footer>
    </main>
  );
}