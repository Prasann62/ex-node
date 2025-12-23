var http = require("http");
var fs = require("fs");

var server = http.createServer(function(req, res) {
    console.log("A request was made: " + req.url);

    if (req.url === "/home" || req.url === "/") {
        res.writeHead(200, { "Content-Type": "text/html" });
        fs.createReadStream(__dirname + "/home.html").pipe(res);
    } 
    
    else if (req.url === "/about") {
        res.writeHead(200, { "Content-Type": "text/html" });
        fs.createReadStream(__dirname + "/about.html").pipe(res);
    } 
    
    else if (req.url === "/contact") {
        res.writeHead(200, { "Content-Type": "text/html" });
        fs.createReadStream(__dirname + "/contact.html").pipe(res);
    } 
    
    else {
        res.writeHead(404, { "Content-Type": "text/html" });
        res.end("<h1>404 Page Not Found</h1>");
    }
});

server.listen(3000, "127.0.0.1");
console.log("Listening on port 3000...");
