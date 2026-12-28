
const http = require('http');
const fs = require('fs');
const queryString = require('querystring');

const port = 3000;

http.createServer((req, res) => {

    if (req.url === '/') {

        fs.readFile('html/web.html', 'utf-8', (error, data) => {

            if (error) {
                res.writeHead(500, { 'content-type': 'text/plain' });
                res.end('Internal server error');
                return;
            }

            res.writeHead(200, { 'content-type': 'text/html' });
            res.end(data);
        });

    } else if (req.url === '/submit' && req.method === 'POST') {

        let dataBody = [];

        req.on('data', (chunk) => {
            dataBody.push(chunk);
        });

        req.on('end', () => {

            let rawData = Buffer.concat(dataBody).toString();
            let readableData = queryString.parse(rawData);

            let dataString = 'My name is ' + readableData.name
                + ' and my email ID is ' + readableData.email
                + '. My gender is ' + readableData.gender + '.';

            console.log(readableData);

            fs.writeFile(
                'text/' + readableData.name + '.txt',
                dataString,
                'utf-8',
                (err) => {

                    if (err) {
                        console.log(err);
                        res.writeHead(500, {
                            'content-type': 'text/plain'
                        });
                        res.end('Internal server error');
                        return;
                    } else {
                        console.log('File created');

                        res.writeHead(200, {
                            'content-type': 'text/html; charset=utf-8'
                        });

                        res.end(`
                            <h1>Data submitted successfully!</h1>
                            <p>Name: ${readableData.name}</p>
                            <p>Email: ${readableData.email}</p>
                            <p>Gender: ${readableData.gender}</p>
                            <p>Your text file has been created.</p>
                        `);
                    }
                }
            );
        });

    } else {
        res.writeHead(404, { 'content-type': 'text/plain' });
        res.end('Page not found');
    }

}).listen(port, () => {
    console.log(`The server is running on port ${port}`);
});
