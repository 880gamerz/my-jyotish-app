import { useState } from 'react'
import { signs, planets } from '../i18n.js'
import { moonSignNow, lordOf } from '../utils/predict.js'
import { themes } from './Predictions.jsx'
const lucky = { Sun: [['Orange','नारंगी'],1], Moon: [['White','सफ़ेद'],2], Mars: [['Red','लाल'],9], Mercury: [['Green','हरा'],5], Jupiter: [['Yellow','पीला'],3], Venus: [['Pink','गुलाबी'],6], Saturn: [['Blue','नीला'],8] }
export default function Rashifal({ li }) {
  const [s, setS] = useState(0)
  const L = a => a[li], h = (moonSignNow() - s + 12) % 12 + 1
  const good = [1,3,6,7,10,11].includes(h), lord = lordOf[s]
  const rows = [
    [['Career','करियर'], good ? ['Push important work forward.','ज़रूरी काम आगे बढ़ाएँ।'] : ['Finish pending work; avoid rushed decisions.','रुके काम निपटाएँ; जल्दबाज़ी न करें।']],
    [['Love','प्रेम'], good ? ['A good day to share your feelings.','मन की बात कहने का अच्छा दिन।'] : ['Listen more and avoid arguments.','अधिक सुनें और बहस से बचें।']],
    [['Health','स्वास्थ्य'], good ? ['Energy is supportive; stay active.','ऊर्जा अच्छी है; सक्रिय रहें।'] : ['Rest well and eat on time.','पूरा आराम करें और समय पर खाएँ।']],
    [['Lucky colour','शुभ रंग'], lucky[lord][0]],
  ]
  return (<>
    <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">{signs.map((n, i) => <button key={i} onClick={() => setS(i)} aria-pressed={s === i} className={`rounded-lg p-3 font-bold ${s === i ? 'bg-[#881337] text-white' : 'bg-gradient-to-br from-amber-200 to-orange-300'}`}>{L(n)}</button>)}</div>
    <div className="bg-white rounded-lg p-4 space-y-2">
      <h3 className="font-bold text-lg">{L(signs[s])}: {L(themes[h - 1])}</h3>
      {rows.map(([k, v]) => <p key={k[0]}><b>{L(k)}:</b> {L(v)}</p>)}
      <p><b>{L(['Lucky number','शुभ अंक'])}:</b> {lucky[lord][1]}</p>
      <small>{L(['General guidance from today’s Moon transit; colour and number follow the sign lord','आज के चंद्र गोचर पर आधारित सामान्य फल; रंग और अंक राशि स्वामी के अनुसार'])} ({L(planets[lord])}).</small>
    </div>
  </>)
}
