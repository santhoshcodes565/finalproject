const r = require('./recipes1000')
console.log('Total recipes:', r.length)
const cuisines = {}
r.forEach(x => { cuisines[x.cuisine] = (cuisines[x.cuisine] || 0) + 1 })
console.log('By cuisine:', JSON.stringify(cuisines, null, 2))
