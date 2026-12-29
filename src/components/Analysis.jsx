import { planets } from '../i18n.js'
import { chart } from '../utils/astrology.js'
import { nature, doshas, rajyogas } from '../utils/analysis.js'

const card = 'bg-white rounded-lg border border-amber-200 p-4 space-y-3'
const tone = { good: 'bg-green-700', bad: 'bg-red-700', neutral: 'bg-slate-600' }
const Badge = ({ k, children }) => <span className={`${tone[k]} text-white text-xs rounded-full px-2 py-1`}>{children}</span>

export default function Analysis({ data, li }) {
  const L = a => a[li]
  const saturn = chart(new Date(), { lat: 0, lon: 0 }).rows[7].sign
  const labels = { good: ['Benefic','शुभ'], bad: ['Malefic','अशुभ'], neutral: ['Neutral','सम'] }
  return (<>
    <div className={card}><h3 className="font-bold">{L(['Benefic and malefic planets','शुभ और अशुभ ग्रह'])}</h3>
      {nature(data).map(p => <div key={p.name}><b>{L(planets[p.name])}</b> <Badge k={p.kind}>{L(labels[p.kind])}</Badge><p className="text-sm">{L(p.why)}</p></div>)}
    </div>
    <div className={card}><h3 className="font-bold">{L(['Dosh analysis','दोष विश्लेषण'])}</h3>
      {doshas(data, saturn).map(d => <div key={d.title[0]}><b>{L(d.title)}</b> <Badge k={d.on ? 'bad' : 'good'}>{L(d.on ? ['Present','उपस्थित'] : ['Absent','अनुपस्थित'])}</Badge>
        {d.on && <p className="text-sm">{L(d.level)}. {L(d.fix)}</p>}</div>)}
    </div>
    <div className={card}><h3 className="font-bold">{L(['Rajyog and auspicious yogas','राजयोग एवं शुभ योग'])}</h3>
      {rajyogas(data).map(y => <div key={y.title[0]} className={y.on ? '' : 'opacity-60'}><b>{L(y.title)}</b> <Badge k={y.on ? 'good' : 'neutral'}>{L(y.on ? ['Active','सक्रिय'] : ['Not formed','नहीं बना'])}</Badge>
        {y.on && <p className="text-sm">{L(y.text)}</p>}</div>)}
    </div>
  </>)
}
