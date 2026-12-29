import { MakeTime, SunPosition, EclipticGeoMoon, GeoVector, Ecliptic, SiderealTime, Observer, SearchRiseSet, Body } from 'astronomy-engine'
const mod = (x, n = 360) => ((x % n) + n) % n
const D = Math.PI / 180
const cent = d => MakeTime(d).tt / 36525
const ayan = d => { const T = cent(d); return 23.8571 + 1.39697 * T + 0.000308 * T * T }
function sidereal(name, date) {
  let l
  if (name === 'Sun') l = SunPosition(date).elon
  else if (name === 'Moon') l = EclipticGeoMoon(date).lon
  else if (name === 'Rahu' || name === 'Ketu') l = 125.04452 - 1934.136261 * cent(date) + (name === 'Ketu' ? 180 : 0)
  else l = Ecliptic(GeoVector(Body[name], date, true)).elon
  return mod(l - ayan(date))
}
export function chart(date, { lat, lon }) {
  const th = mod(SiderealTime(date) * 15 + lon) * D, e = (23.4393 - 0.013 * cent(date)) * D
  const asc = mod(Math.atan2(Math.cos(th), -(Math.sin(th) * Math.cos(e) + Math.tan(lat * D) * Math.sin(e))) / D - ayan(date))
  const lagna = Math.floor(asc / 30)
  const rows = ['Lagna','Sun','Moon','Mars','Mercury','Jupiter','Venus','Saturn','Rahu','Ketu'].map(name => {
    const l = name === 'Lagna' ? asc : sidereal(name, date)
    const retro = name === 'Rahu' || name === 'Ketu' || (!['Lagna','Sun','Moon'].includes(name) && mod(sidereal(name, new Date(+date + 43200000)) - l + 180) < 180)
    const sec = Math.floor((l % 30) * 3600)
    return { name, lon: l, sign: Math.floor(l / 30), house: mod(Math.floor(l / 30) - lagna, 12) + 1,
      dms: `${Math.floor(sec / 3600)}° ${Math.floor(sec / 60) % 60}′ ${sec % 60}″`,
      nak: Math.floor(l / (40 / 3)), pada: Math.floor((l % (40 / 3)) / (10 / 3)) + 1, retro }
  })
  return { lagna, rows }
}
const lords = [['Ketu',7],['Venus',20],['Sun',6],['Moon',10],['Mars',7],['Rahu',18],['Jupiter',16],['Saturn',19],['Mercury',17]]
const YEAR = 365.25 * 86400000
export function dasha(birth, moonLon) {
  const n = moonLon / (40 / 3), first = Math.floor(n) % 9
  let t = +birth - (n % 1) * lords[first][1] * YEAR
  return Array.from({ length: 9 }, (_, i) => {
    const [lord, y] = lords[(first + i) % 9], start = t
    let a = t
    const sub = lords.map((_, j) => { const [s, sy] = lords[(first + i + j) % 9], from = a; a += (y * sy / 120) * YEAR; return { lord: s, start: from, end: a } })
    t += y * YEAR
    return { lord, start, end: t, sub }
  })
}
export function panchang(day, city) {
  const obs = new Observer(city.lat, city.lon, 0), mid = new Date(`${day}T00:00:00+05:30`)
  const rise = SearchRiseSet(Body.Sun, obs, 1, mid, 1).date, set = SearchRiseSet(Body.Sun, obs, -1, rise, 1).date
  const s = sidereal('Sun', rise), m = sidereal('Moon', rise), diff = mod(m - s)
  const t = Math.floor(diff / 12), k = Math.floor(diff / 6), len = set - rise, wd = new Date(`${day}T00:00:00Z`).getUTCDay()
  const part = table => { const a = +rise + (table[wd] - 1) * len / 8; return [a, a + len / 8] }
  const noon = +rise + len / 2
  return { rise, set, paksha: t < 15 ? 'shukla' : 'krishna', tithi: t % 15,
    nak: Math.floor(m / (40 / 3)), yoga: Math.floor(mod(s + m) / (40 / 3)),
    karana: k === 0 ? 10 : k >= 57 ? k - 50 : (k - 1) % 7, moon: Math.floor(m / 30),
    good: [['brahma', [rise - 96 * 60000, rise - 48 * 60000]], ...(wd === 3 ? [] : [['abhijit', [noon - len / 30, noon + len / 30]]])],
    bad: [['rahu', part([8,2,7,5,6,4,3])], ['yama', part([5,4,3,2,1,7,6])], ['gulika', part([7,6,5,4,3,2,1])]] }
}
