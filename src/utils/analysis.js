const mod = (x, n = 360) => ((x % n) + n) % n
export const d9 = lon => Math.floor(lon / (10 / 3)) % 12
const lordOf = ['Mars','Venus','Mercury','Moon','Sun','Mercury','Venus','Mars','Jupiter','Saturn','Saturn','Jupiter']
const own = { Mars: [0,7,9], Mercury: [2,5], Jupiter: [8,11,3], Venus: [1,6,11], Saturn: [9,10,6] }
const byName = data => Object.fromEntries(data.rows.map(r => [r.name, r]))
const houses = (p, lagna) => lordOf.flatMap((l, s) => l === p ? [mod(s - lagna, 12) + 1] : []).sort((a, b) => a - b)

export function nature(data) {
  const P = byName(data)
  return ['Sun','Moon','Mars','Mercury','Jupiter','Venus','Saturn','Rahu','Ketu'].map(name => {
    if (name === 'Rahu' || name === 'Ketu') {
      const h = P[name].house, ok = [3,6,10,11].includes(h)
      return { name, kind: ok ? 'good' : 'bad', why: ok ? [`Placed in house ${h}, a growth house where it gives gains.`, `भाव ${h} (उपचय) में स्थित, यहाँ लाभ देता है।`] : [`Placed in house ${h}, where it can bring confusion or delay.`, `भाव ${h} में स्थित, भ्रम या विलंब दे सकता है।`] }
    }
    const h = houses(name, data.lagna), has = a => h.some(x => a.includes(x)), n = h.join(', ')
    if (has([1,5,9])) {
      const yk = has([4,7,10]) && has([5,9])
      return { name, kind: 'good', why: yk ? [`Yogakaraka: rules both a kendra and a trikona (houses ${n}).`, `योगकारक: केंद्र और त्रिकोण दोनों का स्वामी (भाव ${n})।`] : [`Rules an auspicious trine or the Lagna (houses ${n}).`, `लग्न या त्रिकोण का स्वामी (भाव ${n})।`] }
    }
    if (has([3,6,8,11])) return { name, kind: 'bad', why: [`Rules difficult houses (${n}) and no trine.`, `कठिन भावों (${n}) का स्वामी, त्रिकोण का नहीं।`] }
    return { name, kind: 'neutral', why: [`Rules houses ${n}; results depend on placement and company.`, `भाव ${n} का स्वामी; फल स्थिति और युति पर निर्भर।`] }
  })
}

export function doshas(data, saturnNow) {
  const P = byName(data), bad = [1,2,4,7,8,12]
  const fromLagna = bad.includes(P.Mars.house), fromMoon = bad.includes(mod(P.Mars.sign - P.Moon.sign, 12) + 1)
  const soft = own.Mars.includes(P.Mars.sign)
  const sides = data.rows.slice(1, 8).map(r => mod(r.lon - P.Rahu.lon) < 180)
  const ks = sides.every(x => x) || sides.every(x => !x)
  const phase = [mod(saturnNow - P.Moon.sign, 12)].map(d => d === 11 ? ['Rising phase','पहला चरण'] : d === 0 ? ['Peak phase','मध्य चरण'] : d === 1 ? ['Setting phase','अंतिम चरण'] : null)[0]
  return [
    { title: ['Mangal Dosh','मांगलिक दोष'], on: fromLagna || fromMoon,
      level: soft ? ['Reduced (Mars is strong in its sign)','कम (मंगल स्वराशि या उच्च)'] : fromLagna && fromMoon ? ['High (from Lagna and Moon)','अधिक (लग्न और चंद्र से)'] : ['Mild (from one reference)','हल्का (एक आधार से)'],
      fix: ['Recite Hanuman Chalisa on Tuesdays; match charts before marriage.','मंगलवार को हनुमान चालीसा पढ़ें; विवाह से पहले कुंडली मिलाएँ।'] },
    { title: ['Kaal Sarp Dosh','कालसर्प दोष'], on: ks, level: ['All seven planets on one side of Rahu–Ketu','सातों ग्रह राहु–केतु के एक ओर'],
      fix: ['Worship Lord Shiva on Mondays and chant Maha Mrityunjaya mantra.','सोमवार को शिव पूजा और महामृत्युंजय जाप करें।'] },
    { title: ['Sade Sati (today)','साढ़ेसाती (आज)'], on: !!phase, level: phase,
      fix: ['Help people in need on Saturdays and stay disciplined.','शनिवार को ज़रूरतमंदों की मदद करें और अनुशासन रखें।'] },
  ]
}

export function rajyogas(data) {
  const P = byName(data), L = data.lagna
  const lord = h => lordOf[(L + h - 1) % 12]
  const joined = (a, b) => a.some(x => b.some(y => lord(x) !== lord(y) && P[lord(x)].sign === P[lord(y)].sign))
  const great = [['Ruchaka','रुचक','Mars','courage and leadership','साहस और नेतृत्व'],['Bhadra','भद्र','Mercury','intellect and speech','बुद्धि और वाणी'],['Hamsa','हंस','Jupiter','wisdom and respect','ज्ञान और सम्मान'],['Malavya','मालव्य','Venus','comfort and art','सुख और कला'],['Shasha','शश','Saturn','authority and endurance','अधिकार और धैर्य']]
  return [
    { title: ['Gajakesari Yoga','गजकेसरी योग'], on: mod(P.Jupiter.sign - P.Moon.sign, 12) % 3 === 0, text: ['Jupiter in a kendra from Moon: reputation and good judgement.','चंद्र से केंद्र में गुरु: यश और विवेक।'] },
    { title: ['Budhaditya Yoga','बुधादित्य योग'], on: P.Sun.sign === P.Mercury.sign, text: ['Sun with Mercury: sharp mind and communication.','सूर्य-बुध युति: तेज़ बुद्धि और संवाद कौशल।'] },
    ...great.map(([en, hi, p, a, b]) => ({ title: [`${en} Yoga`, `${hi} योग`], on: own[p].includes(P[p].sign) && [1,4,7,10].includes(P[p].house), text: [`Pancha Mahapurusha yoga giving ${a}.`, `पंच महापुरुष योग, ${b} देता है।`] })),
    { title: ['Dhan Yoga','धन योग'], on: joined([2,11], [1,2,5,9,11]), text: ['Wealth-house lords joined with each other or with Lagna/trine lords.','धन भावेशों की आपस में या लग्न/त्रिकोण भावेशों से युति।'] },
    { title: ['Kendra–Trikona Raj Yoga','केंद्र–त्रिकोण राजयोग'], on: joined([1,4,7,10], [5,9]), text: ['Kendra and trine lords together: rise in status.','केंद्र और त्रिकोण के स्वामियों की युति: पद-प्रतिष्ठा।'] },
  ]
}
