const http = require('http')

const server = http.createServer((req,res) => {
  if(req.url === '/'){
    res.end('This is the home page')
    return

  }
  if (req.url === '/about'){
    res.end("this is the about")
    return 
  }
 res.end(`
    <h1>Opps can not find this page</h1>
    <a href = '/'>back home </a>
    `)
})

server.listen(5000, () => {
  console.log('Server is listening on port 5000...');
});