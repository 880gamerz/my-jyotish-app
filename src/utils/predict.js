import { chart } from './astrology.js'
const mod = (x, n = 360) => ((x % n) + n) % n
export const lordOf = ['Mars','Venus','Mercury','Moon','Sun','Mercury','Venus','Mars','Jupiter','Saturn','Saturn','Jupiter']
const moonAt = t => chart(new Date(t), { lat: 0, lon: 0 }).rows[2].lon
export const moonSignNow = () => Math.floor(moonAt(Date.now()) / 30)
export function amrit(rise) {
  const ghati = [42,48,54,52,38,35,54,44,56,54,44,42,45,44,38,38,34,38,44,48,44,34,34,42,40,48,54]
  const span = 40 / 3, r = +rise, end = r + 86400000, first = Math.floor(moonAt(r) / span)
  const cross = lon => { let a = r - 172800000, b = r + 172800000; while (b - a > 60000) { const m = (a + b) / 2; if (mod(moonAt(m) - lon + 180) - 180 < 0) a = m; else b = m } return a }
  return [0, 1].flatMap(i => {
    const n = (first + i) % 27, s = cross(n * span), len = cross((n + 1) * span) - s
    const from = s + len * ghati[n] / 60, to = from + len * 4 / 60
    return to > r && from < end ? [[from, to]] : []
  })
}
