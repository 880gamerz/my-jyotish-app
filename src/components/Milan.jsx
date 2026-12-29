import { useState } from 'react'
import { chart } from '../utils/astrology.js'
import { milan } from '../utils/match.js'
import { doshas } from '../utils/analysis.js'
import CitySearch from './CitySearch.jsx'

export default function Milan({ li }) {
  const L = a => a[li]
  const blank = { dob: '', time: '', city: { name: 'Delhi', lat: 28.61, lon: 77.21 } }
  const [f, setF] = useState([blank, blank]), [res, setRes] = useState(null)
  const set = (i, k, v) => { setF(f.map((p, j) => j === i ? { ...p, [k]: v } : p)); setRes(null) }
  const submit = e => {
    e.preventDefault()
    const d = f.map(p => chart(new Date(`${p.dob}T${p.time}:00+05:30`), p.city))
    const rows = milan(...d)
    setRes({ rows, total: rows.reduce((a, r) => a + r[2], 0), mang: d.map(x => doshas(x, 0)[0].on) })
  }
  const who = [['Boy','वर'], ['Girl','कन्या']]
  return (<form onSubmit={submit} className="space-y-3">
    {f.map((p, i) => <fieldset key={i} className="bg-white rounded-lg p-4 flex flex-wrap gap-2"><legend className="font-bold text-[#881337]">{L(who[i])}</legend>
      <input required type="date" aria-label={L(['Birth date','जन्म तिथि'])} value={p.dob} onChange={e => set(i, 'dob', e.target.value)} />
      <input required type="time" aria-label={L(['Birth time','जन्म समय'])} value={p.time} onChange={e => set(i, 'time', e.target.value)} />
      <CitySearch value={p.city} onSelect={c => set(i, 'city', c)} placeholder={L(['City','शहर'])} />
    </fieldset>)}
    <button className="bg-[#881337] text-white rounded-md px-4 py-2">{L(['Match Kundli','गुण मिलाएँ'])}</button>
    {res && <div className="bg-white rounded-lg p-4">
      <h3 className="text-2xl font-bold">{res.total} / 36</h3>
      <p>{L(res.total >= 25 ? ['Very good match','बहुत अच्छा मिलान'] : res.total >= 18 ? ['Acceptable match','स्वीकार्य मिलान'] : ['Low score; consult an astrologer','कम अंक; ज्योतिषी से सलाह लें'])}</p>
      {res.rows.map(([en, hi, got, max]) => <div key={en} className="flex justify-between border-t py-1"><span>{L([en, hi])}</span><b>{got} / {max}</b></div>)}
      {res.mang.map((m, i) => <p key={i}>{L(who[i])}: {L(m ? ['Manglik','मांगलिक'] : ['Not Manglik','मांगलिक नहीं'])}</p>)}
    </div>}
  </form>)
}
