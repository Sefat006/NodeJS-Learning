const http = require('http');
const port = 5000;


const usersData = [
    {
        id: 1,
        name: "Rahim Ahmed",
        email: "rahim@example.com",
        age: 22
    },
    {
        id: 2,
        name: "Karim Hasan",
        email: "karim@example.com",
        age: 25
    },
    {
        id: 3,
        name: "Nusrat Jahan",
        email: "nusrat@example.com",
        age: 21
    },
    {
        id: 4,
        name: "Sadia Islam",
        email: "sadia@example.com",
        age: 24
    },
    {
        id: 5,
        name: "Tanvir Hossain",
        email: "tanvir@example.com",
        age: 23
    }
];



http.createServer((req, res) => {

    res.setHeader('Content-type', 'application/json');
    res.write(JSON.stringify(usersData));
    res.end();

}).listen(port, () => {
    console.log(`the port is running on ${port}`);
})