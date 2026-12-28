const http = require('http');
const fs = require('fs');
const port = 3200;


http.createServer((req, res) => {


    if (req.url == '/' || req.url == '/index.html') {

        try {
            // Read main index.html and all partial files
            let index = fs.readFileSync('web/index.html', 'utf-8');
            const header = fs.readFileSync('web/header.html', 'utf-8');
            const hero = fs.readFileSync('web/hero.html', 'utf-8');
            const feature = fs.readFileSync('web/feature.html', 'utf-8');

            // Dynamically replace placeholders with the file contents
            index = index.replace('{{header}}', header);
            index = index.replace('{{hero}}', hero);
            index = index.replace('{{feature}}', feature);

            res.writeHead(200, { "content-type": "text/html" });
            res.write(index);
            res.end();
        } catch (err) {
            res.writeHead(500, { "content-type": "text/plain" });
            res.end("Internal Server Error");
        }

    } else if (req.url == '/style.css') {

        fs.readFile('web/style.css', 'utf-8', (err, data) => {
            if (err) {
                res.writeHead(500, { "content-type": "text/plain" });
                res.end("CSS is Error");
                return;
            }

            res.writeHead(200, { "content-type": "text/css" });
            res.write(data);
            res.end();
        });

    }

    // res.end('this is End');
}).listen(port, () => {
    console.log(`the port is running on port ${port}`);
});
