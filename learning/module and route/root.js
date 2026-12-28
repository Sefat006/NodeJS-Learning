const http = require('http');
const port = 3200;
const useForm = require('./useForm');
const userDataSubmit = require('./userDataSubmit');


http.createServer((req, res) =>{

    if(req.url == '/'){
        useForm(req, res);
    } else if( req.url == "/submit" && req.method=="POST"){
        userDataSubmit(req, res);
    }
    
    // res.end();
}).listen(port, ()=>{
    console.log(`Server is running on port ${port}`);
})

