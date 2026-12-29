import { Sun, ScrollText, HeartHandshake, Star, Sparkles, ShieldAlert, Crown, Hourglass } from 'lucide-react'
const cards = [
  ['panchang', Sun, 'from-orange-500 to-red-600', ['Panchang and Muhurat','पंचांग और मुहूर्त']],
  ['kundli', ScrollText, 'from-indigo-600 to-indigo-950', ['Janam Kundli','जन्म कुंडली']],
  ['milan', HeartHandshake, 'from-pink-600 to-rose-900', ['Kundli Milan','कुंडली मिलान']],
  ['rashifal', Star, 'from-amber-500 to-orange-700', ['Daily Rashifal','दैनिक राशिफल']],
  ['kundli', Sparkles, 'from-violet-600 to-purple-900', ['Predictions','भविष्यफल']],
  ['kundli', ShieldAlert, 'from-red-700 to-rose-950', ['Dosh check','दोष जाँच']],
  ['kundli', Crown, 'from-emerald-600 to-teal-900', ['Rajyog','राजयोग']],
  ['kundli', Hourglass, 'from-sky-600 to-blue-900', ['Vimshottari Dasha','विंशोत्तरी दशा']],
]
export default function Home({ li, open }) {
  return (<>
    <section className="text-center text-white px-4 py-10 bg-gradient-to-br from-[#1e1b4b] via-[#881337] to-[#d97706]">
      <div className="text-6xl text-amber-300">🕉</div>
      <h1 className="text-3xl font-bold mt-2">{['Your stars, in your language','आपके सितारे, आपकी भाषा में'][li]}</h1>
      <p className="text-amber-100 mt-1">{['Kundli, Panchang and matching in one place','कुंडली, पंचांग और मिलान एक ही जगह'][li]}</p>
    </section>
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 p-4 max-w-4xl mx-auto">
      {cards.map(([tab, Icon, color, name]) => <button key={name[0]} onClick={() => open(tab)} className={`bg-gradient-to-br ${color} text-white rounded-2xl p-5 flex flex-col items-center gap-2 font-bold shadow-lg`}><Icon size={32} />{name[li]}</button>)}
    </div>
  </>)
}
