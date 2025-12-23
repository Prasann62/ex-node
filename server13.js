var http = require('http');
var fs = require('fs');

const port=8080;
fs.readFile('./demo.html',function(err,html){
    if (err) throw err;
    http.createServer(function(request,response){
        response.writeHeader(200,{"content-type":"text/html"});
        response.write(html);
        response.end();
    }).listen(port);
})

console.log('server running at http://127.0.0.1:8080/');