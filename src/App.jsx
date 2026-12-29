import { useState } from 'react'
import { MapPin } from 'lucide-react'
import { tr, signs, planets, naks, tithis, yogas, karanas } from './i18n.js'
import { chart, dasha, panchang } from './utils/astrology.js'
import Chart from './components/Chart.jsx'
import Home from './components/Home.jsx'
import Milan from './components/Milan.jsx'
import Rashifal from './components/Rashifal.jsx'
import Predictions from './components/Predictions.jsx'
import CitySearch from './components/CitySearch.jsx'
import { amrit } from './utils/predict.js'

const time = x => new Date(x).toLocaleTimeString('en-IN', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit' })
const date = x => new Date(x).toLocaleDateString('en-IN', { timeZone: 'Asia/Kolkata' })
const card = 'bg-white rounded-lg border border-amber-200 p-4'

export default function App() {
  const [lang, setLang] = useState('hi'), [tab, setTab] = useState('home')
  const [city, setCity] = useState({ name: 'Delhi', lat: 28.61, lon: 77.21 })
  const [day, setDay] = useState(new Date(Date.now() + 19800000).toISOString().slice(0, 10))
  const [f, setF] = useState({ name: '', dob: '', h: '12', m: '00', ap: 'PM' })
  const [res, setRes] = useState(null)
  const t = tr(lang), li = lang === 'hi' ? 1 : 0
  const p = city && day ? panchang(day, city) : null
  const set = k => e => setF({ ...f, [k]: e.target.value })
  const locate = () => navigator.geolocation?.getCurrentPosition(async ({ coords }) => {
    try {
      const r = await fetch(`https://openstreetmap.org{coords.latitude}&lon=${coords.longitude}`)
      const d = await r.json()
      const name = d.address?.city || d.address?.town || d.address?.village || 'My Location'
      setCity({ name, lat: coords.latitude, lon: coords.longitude })
    } catch {
      setCity({ name: 'My Location', lat: coords.latitude, lon: coords.longitude })
    }
    setRes(null)
  })
  const submit = e => {
    e.preventDefault()
    if (!city) return
    const h = (+f.h % 12) + (f.ap === 'PM' ? 12 : 0)
    const birth = new Date(`${f.dob}T${String(h).padStart(2, '0')}:${f.m}:00+05:30`)
    const data = chart(birth, city)
    setRes({ name: f.name, data, dashas: dasha(birth, data.rows[2].lon) })
  }
  const now = Date.now()
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-10 bg-[#1e1b4b] text-amber-100 flex justify-between items-center p-3">
        <button className="text-xl font-bold" onClick={() => setTab('home')}>🕉 ज्योतिष</button>
        <button className="border border-amber-500 rounded-full px-4 py-1" onClick={() => setLang(li ? 'en' : 'hi')}>हिंदी | English</button>
      </header>
      {tab === 'home' && <Home li={li} open={setTab} />}
      <main className="max-w-3xl mx-auto p-4 space-y-4">
        <div className={tab === 'panchang' || tab === 'kundli' ? 'flex flex-wrap items-center gap-2' : 'hidden'}>
          <CitySearch value={city} onSelect={c => { setCity(c); setRes(null) }} placeholder={t('city')} />
          <button type="button" onClick={locate} className="flex items-center gap-1 text-[#881337] font-medium"><MapPin size={16} />{t('near')}</button>
        </div>
        {tab === 'panchang' && <>
          <input type="date" value={day} onChange={e => setDay(e.target.value)} />
          {p && <>
            <div className={`${card} grid grid-cols-2 gap-3`}>
              {[['sunrise', time(p.rise)], ['sunset', time(p.set)], ['tithi', `${tithis[p.tithi === 14 && p.paksha === 'krishna' ? 15 : p.tithi][li]}, ${t(p.paksha)}`], ['nak', naks[p.nak][li]], ['yoga', yogas[p.yoga][li]], ['karana', karanas[p.karana][li]], ['moon', signs[p.moon][li]]].map(([k, v]) => <div key={k}><div className="text-sm text-amber-700">{t(k)}</div><b>{v}</b></div>)}
            </div>
            <small>{t('atrise')}</small>
            <div className={card}><b className="text-green-700">{li ? 'अमृत काल' : 'Amrit Kaal'}</b>{amrit(p.rise).map(([a, b]) => <div key={a}>{date(a)}, {time(a)} – {date(b)}, {time(b)}</div>)}{!amrit(p.rise).length && <div>–</div>}</div>
            {['good', 'bad'].map(g => <div key={g} className={card}>
              <span className={`text-white text-sm rounded-full px-3 py-1 ${g === 'good' ? 'bg-green-700' : 'bg-red-700'}`}>{t(g)}</span>
              {p[g].map(([k, [a, b]]) => <div key={k} className="flex justify-between mt-2"><span>{t(k)}</span><b>{time(a)} – {time(b)}</b></div>)}
            </div>)}
          </>}
        </>}
        {tab === 'kundli' && <>
          <form onSubmit={submit} className={`${card} flex flex-wrap gap-2`}>
            <input required placeholder={t('name')} value={f.name} onChange={set('name')} />
            <input required type="date" value={f.dob} onChange={set('dob')} />
            <select value={f.h} onChange={set('h')}>{Array.from({ length: 12 }, (_, i) => <option key={i}>{i + 1}</option>)}</select>
            <select value={f.m} onChange={set('m')}>{Array.from({ length: 60 }, (_, i) => <option key={i}>{String(i).padStart(2, '0')}</option>)}</select>
            <select value={f.ap} onChange={set('ap')}><option>AM</option><option>PM</option></select>
            <button disabled={!city} className="bg-[#881337] text-white rounded-md px-4 py-2 disabled:opacity-50">{t('make')}</button>
          </form>
          {res && <>
            <h2 className="text-xl font-bold">{res.name}</h2>
            <Chart data={res.data} li={li} />
            <Predictions data={res.data} dashas={res.dashas} li={li} />
            <div className={`${card} overflow-x-auto`}><table className="w-full text-sm whitespace-nowrap text-left">
              <thead><tr>{['planet', 'sign', 'deg', 'nak', 'pada', 'house', 'retro'].map(k => <th key={k} className="p-1">{t(k)}</th>)}</tr></thead>
              <tbody>{res.data.rows.map(r => <tr key={r.name} className="border-t">{[planets[r.name][li], signs[r.sign][li], r.dms, naks[r.nak][li], r.pada, r.house, r.retro ? '✓' : '–'].map((v, i) => <td key={i} className="p-1">{v}</td>)}</tr>)}</tbody>
            </table></div>
            <div className={card}><h3 className="font-bold mb-2">{t('dasha')}</h3>
              {res.dashas.map(d => { const on = now >= d.start && now < d.end; return (
                <details key={d.start} open={on} className={on ? 'bg-amber-100' : ''}>
                  <summary className="py-1">{planets[d.lord][li]}: {date(d.start)} – {date(d.end)} {on && `(${t('now')})`}</summary>
                  {d.sub.map(s => <div key={s.start} className={`pl-6 text-sm ${now >= s.start && now < s.end ? 'font-bold text-[#881337]' : ''}`}>{planets[s.lord][li]}: {date(s.start)} – {date(s.end)}</div>)}
                </details>) })}
            </div>
          </>}
        </>}
        {tab === 'milan' && <Milan li={li} />}
        {tab === 'rashifal' && <Rashifal li={li} />}
      </main>
    </div>
  )
}
