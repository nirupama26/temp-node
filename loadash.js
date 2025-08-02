const load = require('loadash')
let items = [1,[2,[3,[4]]]]

const flat = load.flattenDeep(items)
console.log(flat)