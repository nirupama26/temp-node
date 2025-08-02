const {readFileSync, writeFileSync} = require('fs')

const read1 = readFileSync('./content/first.txt', 'utf8')
const read2 = readFileSync('./content/second.txt', 'utf-8')

writeFileSync('./content/result1sync.txt', `my result is ${read1} and ${read2}`)
console.log(read1, read2)

console.log("done with the task")
console.log("starting with next task")