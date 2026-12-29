import { lordOf } from './predict.js'

const mod = (x, n = 360) => ((x % n) + n) % n

const exaltedSign = { Sun: 0, Moon: 1, Mars: 9, Mercury: 5, Jupiter: 3, Venus: 11, Saturn: 6 }
const debilitatedSign = { Sun: 6, Moon: 7, Mars: 3, Mercury: 11, Jupiter: 9, Venus: 5, Saturn: 0 }
const ownSigns = { Sun:, Moon:, Mars:, Mercury:, Jupiter:, Venus:, Saturn: [9, 10] }

export function planetDignity(name, sign) {
  if (name === 'Rahu' || name === 'Ketu' || name === 'Lagna') return ['Normal', 'सामान्य']
  if (exaltedSign[name] === sign) return ['Exalted (Uchcha)', 'उच्च राशि (अति शुभ)']
  if (debilitatedSign[name] === sign) return ['Debilitated (Neecha)', 'नीच राशि (कमज़ोर)']
  if (ownSigns[name]?.includes(sign)) return ['Own Sign (Swagrihi)', 'स्वराशि (मज़बूत)']
  return ['Friendly / Neutral', 'मित्र / सम राशि']
}

const payaByHouse = {
  1: ['Gold (Swarna)', 'स्वर्ण (सोना)'], 6: ['Gold (Swarna)', 'स्वर्ण (सोना)'], 11: ['Gold (Swarna)', 'स्वर्ण (सोना)'],
  2: ['Silver (Rajat)', 'रजत (चाँदी)'], 5: ['Silver (Rajat)', 'रजत (चाँदी)'], 9: ['Silver (Rajat)', 'रजत (चाँदी)'],
  3: ['Copper (Tamra)', 'ताम्र (ताँबा)'], 7: ['Copper (Tamra)', 'ताम्र (ताँबा)'], 10: ['Copper (Tamra)', 'ताम्र (ताँबा)'],
  4: ['Iron (Loha)', 'लौह (लोहा)'], 8: ['Iron (Loha)', 'लौह (लोहा)'], 12: ['Iron (Loha)', 'लौह (ताम्र/लौह)'],
}

const ganaList = [['Deva', 'देव'], ['Manushya', 'मनुष्य'], ['Rakshasa', 'राक्षस']]
const ganaMap = [0,1,2,1,0,1,0,0,2,2,1,1,0,2,0,2,0,2,2,1,1,0,2,2,1,1,0]
const varnaList = [['Brahmin', 'ब्राह्मण'], ['Kshatriya', 'क्षत्रिय'], ['Vaishya', 'वैश्य'], ['Shudra', 'शूद्र']]
const nadiList = [['Adi (Vata)', 'आदि'], ['Madhya (Pitta)', 'मध्य'], ['Antya (Kapha)', 'अंत्य']]
const tatvaList = [['Fire (Agni)', 'अग्नि'], ['Earth (Prithvi)', 'पृथ्वी'], ['Air (Vayu)', 'वायु'], ['Water (Jal)', 'जल']]

const lagnaLifeData = [
  { day: ['Tuesday, Sunday', 'मंगलवार, रविवार'], month: ['April, August, December', 'अप्रैल, अगस्त, दिसंबर'], years: '22, 24, 28, 32, 36', color: ['Red, Saffron, Yellow', 'लाल, केसरिया, पीला'], num: '9, 1, 3', stone: ['Red Coral (Moonga)', 'मूंगा (Red Coral)'], rudraksha: ['3 Mukhi Rudraksha', 'तीन मुखी रुद्राक्ष'] },
  { day: ['Friday, Wednesday', 'शुक्रवार, बुधवार'], month: ['May, September, January', 'मई, सितंबर, जनवरी'], years: '24, 25, 28, 33, 35', color: ['White, Green, Cream', 'सफ़ेद, हरा, क्रीम'], num: '6, 5, 8', stone: ['Diamond / Opal', 'हीरा या ओपल'], rudraksha: ['6 Mukhi Rudraksha', 'छह मुखी रुद्राक्ष'] },
  { day: ['Wednesday, Friday', 'बुधवार, शुक्रवार'], month: ['June, October, February', 'जून, अक्टूबर, फरवरी'], years: '22, 25, 32, 34, 36', color: ['Green, Yellow, White', 'हरा, पीला, सफ़ेद'], num: '5, 6, 3', stone: ['Emerald (Panna)', 'पन्ना (Emerald)'], rudraksha: ['4 Mukhi Rudraksha', 'चार मुखी रुद्राक्ष'] },
  { day: ['Monday, Thursday', 'सोमवार, गुरुवार'], month: ['July, November, March', 'जुलाई, नवंबर, मार्च'], years: '21, 24, 27, 30, 34', color: ['White, Yellow, Red', 'सफ़ेद, पीला, लाल'], num: '2, 3, 9', stone: ['Natural Pearl (Moti)', 'मोती (Pearl)'], rudraksha: ['2 Mukhi Rudraksha', 'दो मुखी रुद्राक्ष'] },
  { day: ['Sunday, Tuesday', 'रविवार, मंगलवार'], month: ['August, December, April', 'अगस्त, दिसंबर, अप्रैल'], years: '22, 24, 28, 32, 36', color: ['Golden, Orange, Red', 'सुनहरा, नारंगी, लाल'], num: '1, 9, 3', stone: ['Ruby (Manik)', 'माणिक्य (Ruby)'], rudraksha: ['1 or 12 Mukhi Rudraksha', 'एक या बारह मुखी रुद्राक्ष'] },
  { day: ['Wednesday, Friday', 'बुधवार, शुक्रवार'], month: ['September, January, May', 'सितंबर, जनवरी, मई'], years: '23, 25, 29, 32, 35', color: ['Green, White, Sky Blue', 'हरा, सफ़ेद, आसमानी'], num: '5, 6, 8', stone: ['Emerald (Panna)', 'पन्ना (Emerald)'], rudraksha: ['4 Mukhi Rudraksha', 'चार मुखी रुद्राक्ष'] },
  { day: ['Friday, Saturday', 'शुक्रवार, शनिवार'], month: ['October, February, June', 'अक्टूबर, फरवरी, जून'], years: '24, 25, 28, 32, 35', color: ['White, Blue, Green', 'सफ़ेद, नीला, हरा'], num: '6, 8, 5', stone: ['Opal / White Sapphire', 'ओपल या सफ़ेद पुखराज'], rudraksha: ['6 Mukhi Rudraksha', 'छह मुखी रुद्राक्ष'] },
  { day: ['Tuesday, Thursday', 'मंगलवार, गुरुवार'], month: ['November, March, July', 'नवंबर, मार्च, जुलाई'], years: '22, 24, 28, 32, 36', color: ['Red, Yellow, White', 'लाल, पीला, सफ़ेद'], num: '9, 3, 2', stone: ['Red Coral (Moonga)', 'मूंगा (Red Coral)'], rudraksha: ['3 Mukhi Rudraksha', 'तीन मुखी रुद्राक्ष'] },
  { day: ['Thursday, Sunday', 'गुरुवार, रविवार'], month: ['December, April, August', 'दिसंबर, अप्रैल, अगस्त'], years: '23, 26, 29, 32, 35', color: ['Yellow, Saffron, Red', 'पीला, केसरिया, लाल'], num: '3, 1, 9', stone: ['Yellow Sapphire (Pukhraj)', 'पुखराज (Yellow Sapphire)'], rudraksha: ['5 Mukhi Rudraksha', 'पाँच मुखी रुद्राक्ष'] },
  { day: ['Saturday, Friday', 'शनिवार, शुक्रवार'], month: ['January, May, September', 'जनवरी, मई, सितंबर'], years: '25, 27, 30, 33, 36', color: ['Blue, Black, Green', 'नीला, काला, हरा'], num: '8, 6, 5', stone: ['Blue Sapphire (Neelam)', 'नीलम (परीक्षण के बाद)'], rudraksha: ['7 Mukhi Rudraksha', 'सात मुखी रुद्राक्ष'] },
  { day: ['Saturday, Friday', 'शनिवार, शुक्रवार'], month: ['February, June, October', 'फरवरी, जून, अक्टूबर'], years: '24, 27, 30, 33, 36', color: ['Blue, Purple, White', 'नीला, बैंगनी, सफ़ेद'], num: '8, 6, 5', stone: ['Blue Sapphire / Amethyst', 'नीलम या जमुनिया'], rudraksha: ['7 Mukhi Rudraksha', 'सात मुखी रुद्राक्ष'] },
  { day: ['Thursday, Monday', 'गुरुवार, सोमवार'], month: ['March, July, November', 'मार्च, जुलाई, नवंबर'], years: '22, 25, 28, 32, 34', color: ['Yellow, White, Pink', 'पीला, सफ़ेद, गुलाबी'], num: '3, 2, 9', stone: ['Yellow Sapphire (Pukhraj)', 'पुखराज (Yellow Sapphire)'], rudraksha: ['5 Mukhi Rudraksha', 'पाँच मुखी रुद्राक्ष'] },
]

export function buildFullReport(data, dashas, birthYear) {
  const moon = data.rows.find(r => r.name === 'Moon')
  const saturn = data.rows.find(r => r.name === 'Saturn')
  const jupiter = data.rows.find(r => r.name === 'Jupiter')
  const venus = data.rows.find(r => r.name === 'Venus')
  const L = data.lagna
  const info = lagnaLifeData[L]

  const lord7 = lordOf[(L + 6) % 12]
  const lord10 = lordOf[(L + 9) % 12]
  const lord11 = lordOf[(L + 10) % 12]

  // Calculate Job / Career rise ages from Dasha periods ruling 1, 5, 9, 10, 11 or Jupiter/Sun/Mercury/Saturn
  const careerLords = new Set([lordOf[L], lord10, lord11, 'Jupiter', 'Sun', 'Mercury'])
  const jobWindows = []
  dashas.forEach(d => {
    const startAge = Math.round((new Date(d.start).getFullYear()) - birthYear)
    const endAge = Math.round((new Date(d.end).getFullYear()) - birthYear)
    if (endAge >= 20 && startAge <= 38 && careerLords.has(d.lord)) {
      const from = Math.max(21, startAge)
      const to = Math.min(38, endAge)
      if (to >= from) jobWindows.push(`${from}–${to}`)
    }
  })

  // Calculate Marriage timing windows from Dasha/Antardasha ruling 7th lord, Venus, Jupiter, Moon
  const marriageLords = new Set([lord7, 'Venus', 'Jupiter', 'Moon'])
  const marriageWindows = []
  dashas.forEach(d => {
    d.sub.forEach(s => {
      const a1 = new Date(s.start).getFullYear() - birthYear
      const a2 = new Date(s.end).getFullYear() - birthYear
      if (a2 >= 21 && a1 <= 36 && (marriageLords.has(d.lord) || marriageLords.has(s.lord))) {
        const y1 = new Date(Math.max(s.start, new Date(`${birthYear + 21}-01-01`))).getFullYear()
        const y2 = new Date(Math.min(s.end, new Date(`${birthYear + 36}-12-31`))).getFullYear()
        if (y2 >= y1 && marriageWindows.length < 4) {
          marriageWindows.push(`${y1}–${y2} (Age ${y1 - birthYear}–${y2 - birthYear})`)
        }
      }
    })
  })

  // Lal Kitab Remedies based on weak/malefic houses
  const remedies = []
  if ([6, 8, 12].includes(saturn.house)) remedies.push(['Offer mustard oil at a Shani temple on Saturdays and feed crows/dogs.', 'शनिवार को शनि मंदिर में सरसों का तेल चढ़ाएं और कौवों या कुत्तों को रोटी दें।'])
  if ([1, 4, 7, 8, 12].includes(data.rows.find(r => r.name === 'Mars').house)) remedies.push(['Distribute sweet rotis or jaggery on Tuesdays and respect brothers.', 'मंगलवार को मीठी रोटी या गुड़ का दान करें और भाइयों का सम्मान करें।'])
  if ([6, 8, 12].includes(jupiter.house)) remedies.push(['Apply saffron (Kesar) tilak on forehead daily and water a Peepal tree on Thursdays.', 'प्रतिदिन माथे पर केसर का तिलक लगाएं और गुरुवार को पीपल में जल चढ़ाएं।'])
  if ([6, 8, 12].includes(venus.house)) remedies.push(['Serve cows with green fodder or white sweets on Fridays and keep surroundings clean.', 'शुक्रवार को गाय को हरा चारा या सफ़ेद मिठाई खिलाएं और स्वच्छता रखें।'])
  remedies.push(['Offer water (Arghya) to the rising Sun daily in a copper vessel for career and vitality.', 'करियर और उत्तम स्वास्थ्य के लिए प्रतिदिन तांबे के लोटे से उगते सूर्य को अर्घ्य दें।'])

  return {
    avakhada: [
      [['Paya (Birth Foot)', 'पाया'], payaByHouse[moon.house]],
      [['Varna', 'वर्ण'], varnaList[moon.sign % 4]],
      [['Gana', 'गण'], ganaList[ganaMap[moon.nak]]],
      [['Nadi', 'नाड़ी'], nadiList[[0, 1, 2, 2, 1, 0][moon.nak % 6]]],
      [['Tatva (Element)', 'तत्व'], tatvaList[moon.sign % 4]],
      [['Lucky Days', 'शुभ दिन'], info.day],
      [['Lucky Months', 'शुभ महीने'], info.month],
      [['Lucky Ages / Years', 'भाग्योदय वर्ष'], [info.years, info.years]],
      [['Lucky Colours', 'शुभ रंग'], info.color],
      [['Lucky Numbers', 'शुभ अंक'], [info.num, info.num]],
      [['Life Stone (Gem)', 'जीवन रत्न'], info.stone],
      [['Lucky Rudraksha', 'शुभ रुद्राक्ष'], info.rudraksha],
    ],
    jobTiming: {
      en: `Strong career & job opportunities appear between ages ${jobWindows.length ? jobWindows.join(', ') : '22–28'}. Your 10th house (Karma) is ruled by ${lord10} and 11th house (Gains) by ${lord11}, favoring steady growth in leadership, administration, technical, or advisory roles.`,
hi: आपकी कुंडली में नौकरी और करियर में बड़ी सफलता के योग उम्र ${jobWindows.length ? jobWindows.join(', ') : '22–28'} वर्ष के बीच बन रहे हैं। आपका दशम भाव (कर्म) ${lord10} और एकादश भाव (लाभ) ${lord11} के अधीन है, जो प्रशासन, तकनीकी, प्रबंधन या सलाहकार क्षेत्र में उन्नति देता है।,
},
marriageTiming: {
en: Favorable marriage yoga is seen during ${marriageWindows.length ? marriageWindows.join(', ') : 'ages 24–29'}. Your 7th house lord is ${lord7} (${saturn.house === 7 ? 'Saturn in 7th gives a mature, loyal partner after slight delay' : 'bringing a supportive and balanced life partner'}).,
hi: विवाह के प्रबल योग ${marriageWindows.length ? marriageWindows.join(', ') : '24–29 वर्ष की आयु'} के दौरान बन रहे हैं। आपके सप्तम भाव (विवाह) के स्वामी ${lord7} हैं (${saturn.house === 7 ? 'सप्तम भाव में शनि होने से विवाह थोड़ा विलंब से लेकिन अत्यंत स्थायी और जिम्मेदार जीवनसाथी के साथ होता है' : 'जो सहयोगी और समझदार जीवनसाथी का संकेत देते हैं'})।,
},
remedies,
}
}
