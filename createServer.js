const http = require('http')

http.createServer((request,response) => {
    response.writeHead(200,{'content-type':'text/html'})
    response.write("<h1>Hello From Nodejs</h1>")
    response.end()
}).listen(1000)