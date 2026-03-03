const {createServer}= require('http');

const server=createServer((req,res)=>{
  res.write('hey there');
  res.end;
})

server.listen(5000)