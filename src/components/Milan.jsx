import { useState } from 'react'
import { chart } from '../utils/astrology.js'
import { milan } from '../utils/match.js'
import { doshas } from '../utils/analysis.js'
import { signs, naks } from '../i18n.js'
import CitySearch from './CitySearch.jsx'

const kootDetails = {
  'Varna': {
    meaning: ['Spiritual & ego compatibility', 'आध्यात्मिक और अहं (स्वभाव) का संतुलन'],
    good: ['Both partners share compatible work ethics and mutual respect.', 'दोनों के विचारों और कार्यशैली में स्वाभाविक तालमेल रहता है।'],
    bad: ['Differences in ego or life priorities may cause minor clashes.', 'अहं या जीवन की प्राथमिकताओं में अंतर से कभी-कभी वैचारिक मतभेद हो सकते हैं।'],
    fix: ['Perform Vishnu Sahasranama path or donate yellow clothes on Thursday.', 'गुरुवार को पीले वस्त्र या चने की दाल का दान करें।']
  },
  'Vashya': {
    meaning: ['Mutual attraction & influence', 'आपसी आकर्षण, समर्पण और तालमेल'],
    good: ['Strong emotional pull and willingness to adjust for each other.', 'एक-दूसरे के प्रति गहरा लगाव और सामंजस्य बना रहता है।'],
    bad: ['One partner may feel dominated or misunderstood by the other.', 'एक साथी को लग सकता है कि दूसरा उस पर हावी हो रहा है या उसकी बात नहीं समझ रहा।'],
    fix: ['Offer white sweets or rice on Fridays and practice open communication.', 'शुक्रवार को सफ़ेद मिठाई का दान करें और संवाद बनाए रखें।']
  },
  'Tara': {
    meaning: ['Health, longevity & destiny support', 'स्वास्थ्य, आयु और भाग्य का साथ'],
    good: ['Favorable birth stars bring luck, prosperity, and good health after marriage.', 'दोनों के जन्म नक्षत्र शुभ हैं, जिससे विवाह के बाद भाग्योदय और उत्तम स्वास्थ्य मिलता है।'],
    bad: ['Tara Dosh can cause sudden stress, health fluctuations, or financial ups and downs.', 'तारा दोष होने से विवाह के बाद अचानक तनाव, स्वास्थ्य में उतार-चढ़ाव या आर्थिक अस्थिरता आ सकती है।'],
    fix: ['Chant Mrityunjaya Mantra or worship Lord Shiva on Mondays.', 'सोमवार को शिवलिंग पर जल चढ़ाएं और महामृत्युंजय मंत्र का जाप करें।']
  },
  'Yoni': {
    meaning: ['Intimacy, physical & biological harmony', 'शारीरिक, मानसिक और दांपत्य सुख'],
    good: ['High physical compatibility, deep intimacy, and mutual satisfaction.', 'दांपत्य जीवन में गहरा प्रेम, आकर्षण और संतुष्टि बनी रहती है।'],
    bad: ['Yoni Vair (hostile nature) can lead to lack of intimacy, irritability, or dissatisfaction in married life.', 'योनि वैर होने से दांपत्य जीवन में चिड़चिड़ापन, दूरी या असंतुष्टि की स्थिति बन सकती है।'],
    fix: ['Worship Goddess Parvati and Lord Shiva together (Gauri-Shankar Puja).', 'गौरी-शंकर की संयुक्त पूजा करें और शुक्रवार को इत्र या सुगंधित पुष्प अर्पित करें।']
  },
  'Graha Maitri': {
    meaning: ['Mental & intellectual friendship', 'मानसिक स्तर, सोच और मित्रता'],
    good: ['Moon sign lords are friendly—couples think alike and resolve disputes easily.', 'दोनों की राशि के स्वामी मित्र हैं, जिससे सोच मिलती है और झगड़े जल्दी सुलझ जाते हैं।'],
    bad: ['Unfriendly Moon lords cause frequent misunderstandings, communication gaps, and stubbornness.', 'राशि स्वामियों में शत्रुता होने से छोटी बातों पर गलतफहमी, संवादहीनता और ज़िद बढ़ सकती है।'],
    fix: ['Chant "Om Somaya Namah" on Mondays and offer milk/water to the Moon.', 'सोमवार को चंद्रमा को अर्घ्य दें और दोनों के राशि स्वामियों के मंत्र का जाप करें।']
  },
  'Gana': {
    meaning: ['Temperament & daily behavior', 'स्वभाव, क्रोध और व्यवहार का स्तर'],
    good: ['Matching temperaments ensure peace, harmony, and smooth daily living.', 'स्वभाव समान होने से घर में शांति और तालमेल बना रहता है।'],
    bad: ['Gana Dosh (e.g., Deva vs Rakshasa) creates sharp temper clashes, aggressive arguments, and emotional hurt.', 'गण दोष होने से दोनों के स्वभाव में ज़मीन-आसमान का अंतर रहता है, जिससे तीखी बहस और तनाव हो सकता है।'],
    fix: ['Perform Rudrabhishek before marriage and consciously avoid heated arguments.', 'विवाह से पहले रुद्राभिषेक कराएं और क्रोध के समय मौन रहने का अभ्यास करें।']
  },
  'Bhakoot': {
    meaning: ['Family welfare, finances & emotional bond', 'परिवार, धन, संतान और भावनात्मक जुड़ाव'],
    good: ['Strong financial growth, family harmony, and deep emotional bonding.', 'विवाह के बाद आर्थिक उन्नति, पारिवारिक सुख और गहरा प्रेम बढ़ता है।'],
    bad: ['Bhakoot Dosh (6-8, 5-9, or 2-12 Moon positions) can trigger financial strain, family interference, or separation anxiety.', 'भकूट दोष (षडाष्टक, नवपंचम या द्विद्वादश) होने से आर्थिक दबाव, ससुराल पक्ष से तनाव या अलगाव जैसी स्थिति बन सकती है।'],
    fix: ['Cancelled if Moon sign lords are friendly; otherwise donate food grains and perform Navagraha Shanti.', 'यदि राशि स्वामी मित्र हों तो यह दोष कट जाता है; अन्यथा नवग्रह शांति और अन्न दान करें।']
  },
  'Nadi': {
    meaning: ['Genetic, health & progeny (children) compatibility', 'स्वास्थ्य, आनुवंशिक (Genetic) और संतान सुख'],
    good: ['Different Nadis ensure healthy progeny, strong vitality, and energetic harmony.', 'नाड़ी अलग होने से उत्तम संतान सुख, अच्छा स्वास्थ्य और ऊर्जा का संतुलन रहता है।'],
    bad: ['Nadi Dosh (same Nadi) is the most serious Ashtakoot flaw—it can cause health issues for partners, difficulty in childbirth, or lack of mutual energy.', 'नाड़ी दोष सबसे गंभीर माना जाता है—इसके कारण दंपति के स्वास्थ्य में समस्या, संतान प्राप्ति में बाधा या आपसी ऊर्जा में टकराव हो सकता है।'],
    fix: ['Cancelled if both have the same Rashi with different Nakshatras, or same Nakshatra with different Rashi; otherwise perform Mahamrityunjaya Jaap & Swarna/Anna Daan.', 'यदि दोनों की राशि एक हो पर नक्षत्र अलग हों (या नक्षत्र एक हो पर राशि अलग हो) तो नाड़ी दोष कट जाता है; अन्यथा महामृत्युंजय जाप व दान करें।']
  }
}

export default function Milan({ li }) {
  const L = a => a[li]
  const blank = { name: '', dob: '', time: '', city: { name: 'Delhi', lat: 28.61, lon: 77.21 } }
  const [f, setF] = useState([blank, blank])
  const [res, setRes] = useState(null)
  const set = (i, k, v) => {
    setF(f.map((p, j) => (j === i ? { ...p, [k]: v } : p)))
    setRes(null)
  }

  const submit = e => {
    e.preventDefault()
    const d = f.map(p => chart(new Date(`${p.dob}T${p.time}:00+05:30`), p.city))
    const rows = milan(...d)
    const total = rows.reduce((a, r) => a + r[2], 0)
    const mang = d.map(x => doshas(x, 0)[0].on)

    // Check Nadi & Bhakoot cancellations
    const [bMoon, gMoon] = d.map(x => x.rows[2])
    const nadiCancelled =
      (bMoon.sign === gMoon.sign && bMoon.nak !== gMoon.nak) ||
      (bMoon.nak === gMoon.nak && bMoon.sign !== gMoon.sign)
    const manglikBalanced = mang[0] === mang[1]

    setRes({ rows, total, mang, d, nadiCancelled, manglikBalanced })
  }

  const who = [['Boy', 'वर'], ['Girl', 'कन्या']]

  return (
    <div className="space-y-4">
      <form onSubmit={submit} className="space-y-3">
        {f.map((p, i) => (
          <fieldset key={i} className="bg-white rounded-xl border border-amber-200 p-4 flex flex-wrap gap-2 shadow-sm">
            <legend className="font-bold text-[#881337] px-2">{L(who[i])}</legend>
            <input required placeholder={L(['Name', 'नाम'])} value={p.name} onChange={e => set(i, 'name', e.target.value)} />
            <input required type="date" aria-label={L(['Birth date', 'जन्म तिथि'])} value={p.dob} onChange={e => set(i, 'dob', e.target.value)} />
            <input required type="time" aria-label={L(['Birth time', 'जन्म समय'])} value={p.time} onChange={e => set(i, 'time', e.target.value)} />
            <CitySearch value={p.city} onSelect={c => set(i, 'city', c)} placeholder={L(['Birth City', 'जन्म शहर'])} />
          </fieldset>
        ))}
        <button className="bg-gradient-to-r from-[#881337] to-[#d97706] text-white font-bold rounded-lg px-6 py-2.5 shadow">
          {L(['Analyze Full Compatibility', 'विस्तृत गुण मिलान करें'])}
        </button>
      </form>

      {res && (
        <div className="space-y-4">
          {/* Overall Verdict Banner */}
          <div className={`rounded-xl p-5 border-2 ${res.total >= 25 ? 'bg-green-50 border-green-600' : res.total >= 18 ? 'bg-amber-50 border-amber-500' : 'bg-red-50 border-red-600'}`}>
            <div className="flex flex-wrap justify-between items-center gap-2">
              <div>
                <span className="text-xs uppercase font-bold tracking-wider text-slate-600">{L(['Ashtakoot Score', 'अष्टकूट गुण मिलान'])}</span>
                <h3 className="text-3xl font-extrabold text-[#1e1b4b]">{res.total} / 36</h3>
              </div>
              <span className={`px-4 py-1.5 rounded-full text-white font-bold text-sm ${res.total >= 25 ? 'bg-green-700' : res.total >= 18 ? 'bg-amber-600' : 'bg-red-700'}`}>
                {L(res.total >= 25 ? ['Excellent Match', 'उत्तम मिलान'] : res.total >= 18 ? ['Average / Acceptable Match', 'मध्यम / स्वीकार्य मिलान'] : ['Low Score — Caution Advised', 'कम गुण — सावधानी आवश्यक'])}
              </span>
            </div>

            <p className="mt-3 text-sm leading-relaxed">
              {res.total >= 25
                ? L(['Both charts show strong mental, emotional, and physical harmony. Married life is likely to be stable, prosperous, and supportive.', 'दोनों कुंडलियों में मानसिक, भावनात्मक और शारीरिक तालमेल बहुत अच्छा है। वैवाहिक जीवन सुखद, स्थिर और उन्नतिदायक रहने के प्रबल योग हैं।'])
                : res.total >= 18
                ? L(['The match meets the minimum 18-point threshold, meaning marriage is workable, though specific low-scoring areas below will require patience and remedies.', 'यह मिलान न्यूनतम 18 गुणों की शर्त पूरी करता है। विवाह हो सकता है, लेकिन नीचे जिन कूटों में कम अंक मिले हैं, उनमें आपसी समझ और उपायों की आवश्यकता होगी।'])
                : L(['Scoring below 18 points indicates fundamental differences in temperament, health energy, or family harmony. Marrying without proper remedies and planetary cross-checking can lead to frequent conflicts, emotional distance, or domestic stress.', '18 से कम गुण मिलना स्वभाव, स्वास्थ्य ऊर्जा या पारिवारिक तालमेल में गहरे अंतर को दर्शाता है। बिना उचित उपाय और ग्रह मिलान के विवाह करने पर वैवाहिक जीवन में लगातार तनाव, वैचारिक टकराव या अलगाव जैसी चुनौतियाँ आ सकती हैं।'])}
            </p>
          </div>

          {/* Moon Sign & Nakshatra Comparison */}
          <div className="bg-white rounded-xl border border-amber-200 p-4 space-y-1.5 shadow-sm">
            {res.d.map((x, i) => (
              <div key={i} className="text-sm">
                {f[i].name || L(who[i])}: {signs[x.rows[2].sign][li]} ({naks[x.rows[2].nak][li]}) •{' '}
                <span className={res.mang[i] ? 'text-red-700 font-bold' : 'text-green-700 font-bold'}>
                  {L(res.mang[i] ? ['Manglik', 'मांगलिक'] : ['Non-Manglik', 'मांगलिक नहीं'])}
                </span>
              </div>
            ))}
          </div>

          {/* Mangal Dosh Comparison & Consequences */}
          <div className="bg-white rounded-xl border border-amber-200 p-4 space-y-1.5 shadow-sm">
            <h4 className="font-bold text-[#881337]">
              {L(['Mangal Dosh (Kuja Dosha) Analysis', 'मांगलिक दोष विश्लेषण और प्रभाव'])}
            </h4>
            <p className="text-sm leading-relaxed">
              {res.manglikBalanced
                ? L(res.mang[0]
                  ? ['Both Boy and Girl are Manglik. According to Vedic astrology, Mangal Dosh cancels out when both partners have it, ensuring balanced energy.', 'वर और कन्या दोनों मांगलिक हैं। शास्त्रों के अनुसार दोनों के मांगलिक होने पर दोष स्वतः समाप्त (Cancel) हो जाता है और ऊर्जा संतुलित रहती है।']
                  : ['Neither partner has Mangal Dosh. There is no Mars-related marital friction.', 'दोनों में से किसी की कुंडली में मांगलिक दोष नहीं है, जो वैवाहिक शांति के लिए शुभ है।'])
                : L(['CONSEQUENCE WARNING: One partner is Manglik and the other is Non-Manglik. This creates an imbalance in Mars energy—if married without cancellation or remedies, it can cause aggressive arguments, ego battles, health stress for the non-Manglik spouse, or marital discord.', 'महत्वपूर्ण चेतावनी (परिणाम): एक साथी मांगलिक है और दूसरा नहीं। इससे मंगल की ऊर्जा में असंतुलन पैदा होता है—यदि बिना दोष निवारण के विवाह किया जाए, तो वैवाहिक जीवन में अत्यधिक क्रोध, अहं का टकराव, जीवनसाथी के स्वास्थ्य में परेशानी या गृह क्लेश की आशंका रहती है।'])}
            </p>
          </div>

          {/* Detailed 8 Koot Breakdown */}
          <div className="space-y-2.5">
            <h4 className="font-bold text-[#1e1b4b]">
              {L(['Why Each Koot Matched or Failed (With Consequences & Remedies)', 'प्रत्येक कूट के मिलने या न मिलने का कारण, परिणाम और उपाय'])}
            </h4>
            {res.rows.map(([en, hi, got, max]) => {
              const info = kootDetails[en]
              const isZero = got === 0
              const isFull = got === max
              const nadiExempt = en === 'Nadi' && isZero && res.nadiCancelled
              return (
                <div
                  key={en}
                  className={`rounded-xl border p-4 space-y-1.5 ${isZero && !nadiExempt ? 'border-red-300 bg-red-50/30' : 'border-amber-200 bg-white'}`}
                >
                  <div className="flex flex-wrap justify-between items-center gap-2">
                    <div className="font-bold text-[#1e1b4b]">
                      {L([en, hi])} <span className="font-normal text-xs text-slate-600">({L(info.meaning)})</span>
                    </div>
                    <span className={`px-3 py-0.5 rounded-full text-xs font-bold text-white ${isFull ? 'bg-green-700' : isZero && !nadiExempt ? 'bg-red-700' : 'bg-amber-600'}`}>
                      {got} / {max}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed">{L(isZero ? info.bad : info.good)}</p>
                  {nadiExempt && (
                    <p className="text-xs font-semibold text-green-700">
                      ✓ {L(['Good News: Nadi Dosh is cancelled here due to same Moon sign/different Nakshatra rule.', 'शुभ संकेत: समान राशि/भिन्न नक्षत्र नियम के कारण यहाँ नाड़ी दोष स्वतः निरस्त (Cancel) हो रहा है।'])}
                    </p>
                  )}
                  {isZero && !nadiExempt && (
                    <p className="text-xs text-amber-900 bg-amber-50 rounded-lg p-2">
                      {L(info.fix)}
                    </p>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
