const http = require('http')
const data = require('./empdata')
http.createServer((request,response) => {
    response.writeHead(200,{'content-type':'application\json'})
    // response.write(JSON.stringify({name:'shivam', dep: 'It'}))
    response.write(JSON.stringify(data))
    response.end()
}).listen(1000)