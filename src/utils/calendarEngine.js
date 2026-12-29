import { SunPosition, EclipticGeoMoon, Observer, SearchRiseSet, Body } from 'astronomy-engine'

const mod = (x, n = 360) => ((x % n) + n) % n

function tithiAt(date) {
  const s = SunPosition(date).elon
  const m = EclipticGeoMoon(date).lon
  const diff = mod(m - s)
  const raw = Math.floor(diff / 12) // 0..29
  return {
    raw,
    paksha: raw < 15 ? 'shukla' : 'krishna',
    tithi: raw % 15, // 0..14 (14 = Purnima in shukla, Amavasya in krishna)
    sunSign: Math.floor(mod(s - 24) / 30),
    moonNak: Math.floor(mod(m - 24) / (40 / 3)),
  }
}

const hinduMonths = [
  ['Chaitra', 'चैत्र'], ['Vaishakha', 'वैशाख'], ['Jyeshtha', 'ज्येष्ठ'],
  ['Ashadha', 'आषाढ़'], ['Shravana', 'श्रावण'], ['Bhadrapada', 'भाद्रपद'],
  ['Ashwin', 'आश्विन'], ['Kartika', 'कार्तिक'], ['Margashirsha', 'मार्गशीर्ष'],
  ['Pausha', 'पौष'], ['Magha', 'माघ'], ['Phalguna', 'फाल्गुन']
]

const festivalRules = [
  { m: 0, p: 'shukla', t: 0, en: 'Chaitra Navratri / Gudi Padwa', hi: 'चैत्र नवरात्रि / गुड़ी पड़वा' },
  { m: 0, p: 'shukla', t: 8, en: 'Ram Navami', hi: 'राम नवमी' },
  { m: 0, p: 'shukla', t: 14, en: 'Hanuman Jayanti', hi: 'हनुमान जयंती' },
  { m: 1, p: 'shukla', t: 2, en: 'Akshaya Tritiya', hi: 'अक्षय तृतीया' },
  { m: 3, p: 'shukla', t: 14, en: 'Guru Purnima', hi: 'गुरु पूर्णिमा' },
  { m: 4, p: 'shukla', t: 4, en: 'Nag Panchami', hi: 'नाग पंचमी' },
  { m: 4, p: 'shukla', t: 14, en: 'Raksha Bandhan', hi: 'रक्षाबंधन' },
  { m: 5, p: 'krishna', t: 7, en: 'Krishna Janmashtami', hi: 'श्रीकृष्ण जन्माष्टमी' },
  { m: 5, p: 'shukla', t: 3, en: 'Ganesh Chaturthi', hi: 'गणेश चतुर्थी' },
  { m: 6, p: 'shukla', t: 0, en: 'Sharad Navratri Begins', hi: 'शारदीय नवरात्रि प्रारंभ' },
  { m: 6, p: 'shukla', t: 9, en: 'Vijayadashami (Dussehra)', hi: 'विजयादशमी (दशहरा)' },
  { m: 6, p: 'shukla', t: 14, en: 'Sharad Purnima', hi: 'शरद पूर्णिमा' },
  { m: 7, p: 'krishna', t: 3, en: 'Karwa Chauth', hi: 'करवा चौथ' },
  { m: 7, p: 'krishna', t: 12, en: 'Dhanteras', hi: 'धनतेरस' },
  { m: 7, p: 'krishna', t: 14, en: 'Diwali (Lakshmi Puja)', hi: 'दीपावली (लक्ष्मी पूजा)' },
  { m: 7, p: 'shukla', t: 1, en: 'Bhai Dooj', hi: 'भाई दूज' },
  { m: 7, p: 'shukla', t: 5, en: 'Chhath Puja', hi: 'छठ पूजा' },
  { m: 10, p: 'shukla', t: 4, en: 'Basant Panchami', hi: 'बसंत पंचमी' },
  { m: 11, p: 'krishna', t: 13, en: 'Maha Shivaratri', hi: 'महाशिवरात्रि' },
  { m: 11, p: 'shukla', t: 14, en: 'Holika Dahan / Holi', hi: 'होलिका दहन / होली' },
]

export function getMonthCalendar(year, monthIndex, city = { lat: 28.61, lon: 77.21 }) {
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate()
  const obs = new Observer(city.lat, city.lon, 0)
  const list = []

  for (let d = 1; d <= daysInMonth; d++) {
    const iso = `${year}-${String(monthIndex + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`
    const mid = new Date(`${iso}T00:00:00+05:30`)
    let rise = mid
    try { rise = SearchRiseSet(Body.Sun, obs, 1, mid, 1).date } catch {}
    const info = tithiAt(rise)
    // Approximate Purnimanta lunar month from sun's sidereal sign
    const lunarMonthIdx = (info.sunSign + (info.paksha === 'krishna' ? 1 : 0)) % 12
    const special = []

    if (info.tithi === 10) special.push({ type: 'ekadashi', en: 'Ekadashi Vrat', hi: 'एकादशी व्रत' })
    if (info.tithi === 12) special.push({ type: 'pradosh', en: 'Pradosh Vrat', hi: 'प्रदोष व्रत' })
    if (info.tithi === 14 && info.paksha === 'shukla') special.push({ type: 'purnima', en: 'Purnima', hi: 'पूर्णिमा' })
    if (info.tithi === 14 && info.paksha === 'krishna') special.push({ type: 'amavasya', en: 'Amavasya', hi: 'अमावस्या' })
    if (monthIndex === 0 && d === 14) special.push({ type: 'festival', en: 'Makar Sankranti', hi: 'मकर संक्रांति' })

    const fest = festivalRules.find(f => f.m === lunarMonthIdx && f.p === info.paksha && f.t === info.tithi)
    if (fest) special.push({ type: 'festival', en: fest.en, hi: fest.hi })

    list.push({
      day: d,
      iso,
      weekday: mid.getDay(),
      paksha: info.paksha,
      tithi: info.tithi,
      nak: info.moonNak,
      month: hinduMonths[lunarMonthIdx],
      special,
    })
  }
  return list
}
