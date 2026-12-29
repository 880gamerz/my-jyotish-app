import { lordOf } from './predict.js'
const yoni = [0,1,2,3,3,4,5,2,5,6,6,7,8,9,8,9,10,10,4,11,12,11,13,0,13,7,1]
const enemies = ['7-9','1-13','0-8','4-10','3-12','2-11','5-6']
const gana = [0,1,2,1,0,1,0,0,2,2,1,1,0,2,0,2,0,2,2,1,1,0,2,2,1,1,0]
const rel = { Sun: [['Moon','Mars','Jupiter'],['Venus','Saturn']], Moon: [['Sun','Mercury'],[]], Mars: [['Sun','Moon','Jupiter'],['Mercury']], Mercury: [['Sun','Venus'],['Moon']], Jupiter: [['Sun','Moon','Mars'],['Mercury','Venus']], Venus: [['Mercury','Saturn'],['Sun','Moon']], Saturn: [['Mercury','Venus'],['Sun','Moon','Mars']] }
const like = (a, b) => rel[a][0].includes(b) ? 2 : rel[a][1].includes(b) ? 0 : 1
const varna = s => [2,1,0,3][s % 4]
const vashya = s => [0,0,1,2,3,1,1,4,1,0,1,2][s]
export function milan(boy, girl) {
  const [b, g] = [boy, girl].map(d => ({ n: d.rows[2].nak, s: d.rows[2].sign }))
  const bv = vashya(b.s), gv = vashya(g.s), pair = [bv, gv].sort().join('')
  const tara = (x, y) => [3,5,7].includes(((y - x + 27) % 27 + 1) % 9) ? 0 : 1.5
  const ya = yoni[b.n], yb = yoni[g.n], a = lordOf[b.s], c = lordOf[g.s]
  const x = like(a, c), y = like(c, a)
  const maitri = a === c ? 5 : x + y === 4 ? 5 : x + y === 3 ? 4 : x === 1 && y === 1 ? 3 : x + y === 2 ? 1 : x + y === 1 ? 0.5 : 0
  return [
    ['Varna','वर्ण', varna(b.s) >= varna(g.s) ? 1 : 0, 1],
    ['Vashya','वश्य', bv === gv ? 2 : ['13','34'].includes(pair) ? 0 : pair === '12' ? 0.5 : 1, 2],
    ['Tara','तारा', tara(g.n, b.n) + tara(b.n, g.n), 3],
    ['Yoni','योनि', ya === yb ? 4 : enemies.includes([ya, yb].sort((m, n) => m - n).join('-')) ? 0 : 2, 4],
    ['Graha Maitri','ग्रह मैत्री', maitri, 5],
    ['Gana','गण', [[6,6,0],[5,6,0],[1,0,6]][gana[b.n]][gana[g.n]], 6],
    ['Bhakoot','भकूट', [2,5,6,8,9,12].includes((b.s - g.s + 12) % 12 + 1) ? 0 : 7, 7],
    ['Nadi','नाड़ी', [0,1,2,2,1,0][b.n % 6] === [0,1,2,2,1,0][g.n % 6] ? 0 : 8, 8],
  ]
}
