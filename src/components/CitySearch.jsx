import { useState, useEffect } from 'react'
import cities from '../data/cities.js'

export default function CitySearch({ value, onSelect, placeholder }) {
  const [q, setQ] = useState(value?.name || 'Delhi')
  const [list, setList] = useState([])
  const [open, setOpen] = useState(false)

  useEffect(() => { if (value?.name) setQ(value.name) }, [value?.name])

  useEffect(() => {
    const t = setTimeout(async () => {
      if (!q || q.trim().length < 2) { setList([]); return }
      const local = cities.filter(c => c.name.toLowerCase().includes(q.trim().toLowerCase()))
      try {
        const res = await fetch(`https://openstreetmap.org{encodeURIComponent(q)}`)
        const data = await res.json()
        const online = data.map(d => ({ name: d.display_name.split(',').slice(0, 2).join(', '), lat: +d.lat, lon: +d.lon }))
        setList([...local, ...online].filter((v, i, a) => a.findIndex(x => x.name === v.name) === i).slice(0, 8))
      } catch {
        setList(local.slice(0, 8))
      }
    }, 350)
    return () => clearTimeout(t)
  }, [q])

  return (
    <div className="relative flex-1 min-w-[180px]">
      <input
        aria-label={placeholder}
        placeholder={placeholder}
        value={q}
        onFocus={e => { e.target.select(); setOpen(true) }}
        onBlur={() => setTimeout(() => setOpen(false), 200)}
        onChange={e => { setQ(e.target.value); setOpen(true) }}
        className="w-full"
      />
      {open && list.length > 0 && (
        <ul className="absolute z-20 left-0 right-0 bg-white border border-amber-400 rounded-md shadow-lg max-h-48 overflow-y-auto mt-1 text-sm">
          {list.map((c, i) => (
            <li key={i} onMouseDown={() => { setQ(c.name); onSelect(c); setOpen(false) }} className="p-2 hover:bg-amber-100 cursor-pointer border-b border-amber-100">
              {c.name}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
