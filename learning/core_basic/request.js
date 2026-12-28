const http = require('http');
const port = 5600;

http.createServer((req, res)=>{

    if(req.url == '/') res.write('<h1>Home Page</h1>');
    else if( req.url == '/login') res.write('<h1>Login Page</h1>');
    else res.write('<h1>Emnei r Ki</h1>')


    res.end();
}).listen(port, ()=>{
    console.log(`the server is running on port ${port}`);
});