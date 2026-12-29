import { useState } from 'react'
import { planets } from '../i18n.js'
import { d9 } from '../utils/analysis.js'
import Analysis from './Analysis.jsx'

const north = [[200,95],[100,45],[45,100],[95,200],[45,300],[100,355],[200,305],[300,355],[355,300],[305,200],[355,100],[300,45]]
const south = [[1,0],[2,0],[3,0],[3,1],[3,2],[3,3],[2,3],[1,3],[0,3],[0,2],[0,1],[0,0]]

function One({ title, lagna, rows, style, li }) {
  const names = sign => rows.filter(r => r.sign === sign).map(r => planets[r.name][li].slice(0, li ? 4 : 2))
  const list = (items, x, y) => items.map((n, j) => <text key={n} x={x + (j % 2 ? 18 : -18)} y={y + Math.floor(j / 2) * 14}>{n}</text>)
  return (
    <figure className="w-full max-w-md mx-auto">
      <figcaption className="font-bold text-center mb-1">{title}</figcaption>
      <svg viewBox="0 0 400 400" className="w-full bg-amber-50" fontSize="13" textAnchor="middle" fill="#1e1b4b">
        {style === 'north' ? <>
          <path d="M2 2H398V398H2Z M2 2L398 398 M398 2L2 398 M200 2L398 200L200 398L2 200Z" fill="none" stroke="#881337" strokeWidth="2" />
          {north.map(([x, y], i) => { const s = (lagna + i) % 12; return <g key={i}><text x={x} y={y - 14} fill="#d97706" fontWeight="bold">{s + 1}</text>{list(names(s), x, y + 2)}</g> })}
        </> : south.map(([c, r], s) => <g key={s}>
          <rect x={c * 99 + 2} y={r * 99 + 2} width="99" height="99" fill={s === lagna ? '#fde68a' : 'none'} stroke="#881337" strokeWidth="2" />
          <text x={c * 99 + 18} y={r * 99 + 18} fill="#d97706" fontWeight="bold">{s + 1}</text>
          {s === lagna && <text x={c * 99 + 75} y={r * 99 + 18} fill="#881337">{li ? 'लग्न' : 'Asc'}</text>}
          {list(names(s), c * 99 + 51, r * 99 + 40)}
        </g>)}
      </svg>
    </figure>
  )
}

export default function Chart({ data, li }) {
  const [style, setStyle] = useState('north')
  const rows = data.rows.filter(r => r.name !== 'Lagna')
  const moon = rows.find(r => r.name === 'Moon').sign
  const L = a => a[li]
  return (<>
    <div className="flex justify-center gap-2">
      {[['north', ['North Indian','उत्तर भारतीय']], ['south', ['South Indian','दक्षिण भारतीय']]].map(([k, n]) =>
        <button key={k} type="button" aria-pressed={style === k} onClick={() => setStyle(k)} className={`rounded-full border border-[#881337] px-4 py-1 ${style === k ? 'bg-[#881337] text-white' : ''}`}>{L(n)}</button>)}
    </div>
    <One title={L(['Lagna chart (D1)','लग्न कुंडली (D1)'])} lagna={data.lagna} rows={rows} style={style} li={li} />
    <One title={L(['Moon chart','चंद्र कुंडली'])} lagna={moon} rows={rows} style={style} li={li} />
    <One title={L(['Navamsa (D9)','नवमांश (D9)'])} lagna={d9(data.rows[0].lon)} rows={rows.map(r => ({ name: r.name, sign: d9(r.lon) }))} style={style} li={li} />
    <Analysis data={data} li={li} />
  </>)
}
