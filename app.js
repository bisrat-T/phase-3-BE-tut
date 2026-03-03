// // const bisri=require('./name');
// // const hey=require('./function')
// // hey("bisri")
// const {readFileSync, writeFileSync} = require('fs');
// let first=readFileSync('./texts/first.txt', 'utf8')

// console.log(first)
// writeFileSync('./texts/second.txt',`secode: ${first})`)
// writeFileSync('./texts/three.txt',`secode: ${first})`)

const http=require('http');
const server=http.createServer((req, res)=>{
  res.write('hell kii')
  res.end()
})
server.listen(5000)