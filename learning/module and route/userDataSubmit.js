const queryString = require('querystring');

const userDataSubmit = (req, res) => {
    let dataBody = [];

    req.on('data', (chunk) => {
        dataBody.push(chunk);
    });

    req.on('end', () => {
        let rawData = Buffer.concat(dataBody).toString();
        let readableData = queryString.parse(rawData);

        let dataString = "My name is " + readableData.name + ", My email account is " + readableData.email;
        console.log(dataString);

        res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });

        res.write(`
        <h1>Data submitted successfully!</h1>
        <p>Name: ${readableData.name}</p>
        <p>Email: ${readableData.email}</p>
        <p>Gender: ${readableData.gender}</p>
        <p>Your text file has been created.</p>
    `);

    res.end();
    });


};

module.exports = userDataSubmit;
