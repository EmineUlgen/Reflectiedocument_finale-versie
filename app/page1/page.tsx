import Link from "next/link";

export default function Page1() {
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
        <h1 className="text-3xl font-bold text-gray-900 mt-2 mb-2">Leidt AI-slop tot de dood van sociale media?</h1>
        <p className="text-gray-400 text-sm mb-8">Dominique Deckmyn – 2 januari 2026</p>

        <div className="prose prose-gray max-w-none text-gray-700 leading-relaxed space-y-5">
          <p>Sociale media slibben de jongste paar maanden angstwekkend snel dicht met AI-slop: video's met mensen die niet bestaan en gebeurtenissen die zich niet hebben voorgedaan. Blijven we daar in 2026 naar kijken?</p>
          <p>De grootste technologische doorbraak van 2025, of toch die met de zichtbaarste gevolgen, zijn de videogenerators als Sora en Veo, waardoor iedereen nu in enkele seconden een realistisch uitziende video kan maken over elk onderwerp.</p>
          <p>Dat we zoveel AI-slop te zien krijgen de jongste weken, heeft niet alleen te maken met de enorm toegenomen productie, maar ook met wat algoritmes ons aanbevelen. Als je op Youtube een nieuwe account aanmaakt, dan is 20 procent van de video's die je worden aangeboden van AI afkomstig.</p>
          <p>Mark Zuckerberg heeft het in oktober letterlijk gezegd: AI-gegenereerde inhoud betekent een nieuw tijdperk in sociale media. Tijdens het eerste tijdperk deelden we ons eigen leven op Facebook en Instagram. Maar al snel bleek dat we ons liever vergapen aan de levens van celebrity's en influencers. En nu komt er een stortvloed van AI-video's aan.</p>
          <p>Zuckerberg stelt het voor alsof die AI-inhoud er gewoon bovenop komt. Maar laten we wel wezen: hoe meer AI in onze feed, hoe minder video's we bekijken van professionele makers en van onze eigen vrienden.</p>
          <p>Volgens Zuckerberg is dit wat we écht willen: boven op de algoritmes die ons altijd precies tonen wat we graag zien, komen nu de videogenerators die daar zonder enige beperking eindeloos meer van kunnen genereren.</p>
          <p>Die beelden zijn niet echt. Die mensen bestaan niet, die dingen zijn nooit gebeurd. Maar Zuckerberg gaat ervan uit dat dat er niet toe doet: u wilt kattenvideo's, u krijgt kattenvideo's die nog veel schattiger zijn dan in het echt.</p>
          <p>Zelf ben ik de afgelopen twee maanden uiterst gevoelig geworden voor AI-slop: vanaf het moment dat ik de indruk krijg dat een video AI-gegenereerd is, klik ik 'm weg. Net zoals ik stop met een tekst te lezen zodra ik vermoed dat ChatGPT de voornaamste auteur was.</p>
          <p>Maar horen ze thuis op Instagram en Facebook? Dat waren toch 'sociale' media. Wat precies is de sociale dimensie van kijken naar een eindeloze stroom van door een computer gegenereerde video's, aanbevolen door een algoritme? In die zin zien we nu de dood van sociale media.</p>
        </div>

        <div className="mt-10 pt-6 border-t border-gray-200 flex gap-4">
          <Link href="/page2" className="bg-blue-600 text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-blue-700 transition">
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