const http = require('http');

http.createServer((req, res) => {

    res.setHeader("Content-Type", "text/html; charset=utf-8");

    res.write(`
<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>HTML Elements Demo</title>
</head>

<body>

    <p>Current time example:</p>
    <time datetime="2026-10-27">`+new Date()+`</time>

</body>
</html>
    `);

    res.end();

}).listen(4800, ()=> {
    console.log('the server is running on port 4800');
});