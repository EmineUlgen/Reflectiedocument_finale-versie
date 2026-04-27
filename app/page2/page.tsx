import Link from "next/link";

export default function Page2() {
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
        <span className="text-xs font-semibold text-blue-500 uppercase tracking-wide">De Helpdesk</span>
        <h1 className="text-3xl font-bold text-gray-900 mt-2 mb-2">Vibecoding: zo maak je in enkele minuten je eigen games, websites en apps met AI</h1>
        <p className="text-gray-400 text-sm mb-8">Dominique Deckmyn – 23 januari 2026</p>

        <div className="prose prose-gray max-w-none text-gray-700 leading-relaxed space-y-5">
          <p>'Vibecoding', ofwel coderen met AI, maakt al een goede kans om het woord van 2026 te worden. AI gebruiken om je eigen apps en websites te bouwen is eigenlijk al twee jaar in opmars. Maar de jongste weken lijkt het fenomeen in een stroomversnelling te zijn gekomen.</p>
          <p>Ja: een simpel programma, zoals een spelletje dat je in je browser kunt spelen, dat kun je nu werkelijk in een-twee-drie maken met alleen maar een prompt. Denk aan "maak een spel waarbij je cocktails moet mixen".</p>
          <p>Wil je iets ambitieuzers ontwikkelen, dan moet je wel een beetje weten waar je mee bezig bent. Je hoeft niet te kunnen programmeren, je hoeft zelfs geen programmacode te kunnen lezen, maar je moet nadenken over wat je precies wilt bouwen en welke componenten daarvoor nodig zijn.</p>
          <p>Open een chatbot naar keuze: Gemini, ChatGPT, Copilot, Claude. De gratis versie volstaat. En vraag om een simpel spel. Zowel Gemini als ChatGPT produceert dan een hoop code in een combinatie van HTML en Javascript. Die bewaar je in een document met de extensie '.html'.</p>
          <p>Na een tijdje durf je iets meer complexe apps aan. Terwijl de AI voor grafische apps zoals spelletjes en websites meestal spontaan naar HTML en Javascript zal grijpen, kom je voor apps met meer tekst of cijfers eerder bij de programmeertaal Python uit.</p>
          <p>Wie verder wil gaan dan dat – zonder zelf te gaan programmeren – moet 'agentic' gaan werken: met een AI-systeem dat zelfstandig aan de slag gaat en je programmabestanden kan zien en zelf kan wijzigen. Dan gaat alles veel sneller en kun je eigenlijk haast alles bouwen.</p>
          <p>Met VS Code, Github, Supabase en Vercel kun je haast alles bouwen — letterlijk zonder een lijn code te schrijven, of zelfs maar te lezen.</p>
        </div>

        <div className="mt-10 pt-6 border-t border-gray-200 flex gap-4">
          <Link href="/page3" className="bg-blue-600 text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-blue-700 transition">
            Volgend artikel →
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