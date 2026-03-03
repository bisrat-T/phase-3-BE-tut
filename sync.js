const {readFileSync, writeFileSync}= require('fs');
const first=readFileSync('./texts/first.txt','utf8');
const second=readFileSync('./texts/second.txt','utf8');

const four=writeFileSync('./texts/four.txt',`hello four: ${first} ${second}`)