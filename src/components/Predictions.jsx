import { signs, planets } from '../i18n.js'
import { lordOf } from '../utils/predict.js'
const split = s => s.split(';').map(x => x.split('|'))
export const themes = split('self and health|स्वयं और स्वास्थ्य;money and family|धन और परिवार;courage and effort|साहस और परिश्रम;home and comfort|घर और सुख;learning and creativity|शिक्षा और रचनात्मकता;service and competition|सेवा और प्रतिस्पर्धा;partnership|साझेदारी और विवाह;change and research|परिवर्तन और शोध;fortune and higher study|भाग्य और उच्च शिक्षा;career and status|करियर और प्रतिष्ठा;gains and friends|लाभ और मित्र;expenses and foreign links|व्यय और विदेश')
const traits = split('bold and quick to act|साहसी और फुर्तीले;steady and practical|स्थिर और व्यावहारिक;curious and expressive|जिज्ञासु और वाक्पटु;caring and sensitive|भावुक और स्नेही;confident and generous|आत्मविश्वासी और उदार;careful and analytical|सावधान और विश्लेषणशील;balanced and social|संतुलित और मिलनसार;intense and determined|गहन और दृढ़;optimistic and principled|आशावादी और सिद्धांतवादी;disciplined and patient|अनुशासित और धैर्यवान;original and humane|मौलिक और मानवीय;imaginative and kind|कल्पनाशील और दयालु')
export default function Predictions({ data, dashas, li }) {
  const L = a => a[li], P = n => data.rows.find(r => r.name === n)
  const moon = P('Moon').sign, now = Date.now()
  const lord = h => { const n = lordOf[(data.lagna + h - 1) % 12]; return { n: L(planets[n]), h: P(n).house } }
  const line = (h, en, hi) => { const x = lord(h); return L([`${en}: your ${h}th-house lord ${x.n} sits in house ${x.h}, linking this area with ${themes[x.h - 1][0]}.`, `${hi}: भाव ${h} का स्वामी ${x.n} भाव ${x.h} में है, इसलिए इसका संबंध ${themes[x.h - 1][1]} से है।`]) }
  const m = dashas.find(d => now >= d.start && now < d.end), a = m?.sub.find(d => now >= d.start && now < d.end)
  const items = [
    [['Personality','व्यक्तित्व'], L([`${signs[data.lagna][0]} Lagna makes you ${traits[data.lagna][0]}. With the Moon in ${signs[moon][0]}, your mind is ${traits[moon][0]}.`, `${signs[data.lagna][1]} लग्न से आप ${traits[data.lagna][1]} हैं। चंद्र ${signs[moon][1]} में होने से मन ${traits[moon][1]} है।`])],
    [['Career and finance','करियर और धन'], `${line(10, 'Career', 'करियर')} ${line(11, 'Income', 'आय')}`],
    [['Marriage and relationships','विवाह और संबंध'], line(7, 'Partnership', 'साझेदारी')],
    [['Health','स्वास्थ्य'], `${line(1, 'Vitality', 'ऊर्जा')} ${L(['For any health concern, see a doctor.', 'स्वास्थ्य समस्या हो तो डॉक्टर से मिलें।'])}`],
    ...(m && a ? [[['Current Dasha','वर्तमान दशा'], L([`${planets[m.lord][0]} Mahadasha highlights ${themes[P(m.lord).house - 1][0]}; the ${planets[a.lord][0]} Antardasha adds ${themes[P(a.lord).house - 1][0]}.`, `${planets[m.lord][1]} महादशा में ${themes[P(m.lord).house - 1][1]} प्रमुख है; ${planets[a.lord][1]} अंतर्दशा ${themes[P(a.lord).house - 1][1]} जोड़ती है।`])]] : []),
  ]
  return <div className="space-y-3">{items.map(([h, text]) => <section key={h[0]} className="bg-white border-l-4 border-[#d97706] rounded-lg p-4"><h3 className="font-bold text-[#881337]">{L(h)}</h3><p>{text}</p></section>)}</div>
}
