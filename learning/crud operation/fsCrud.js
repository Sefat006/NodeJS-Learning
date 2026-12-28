const fs = require('fs');


const args = process.argv;
const data = fs.readFileSync('files/apple.txt',"utf-8");
data.process.argv;
console.log(data);

// fs.writeFileSync("files/apple.txt","An apple a day, keeps the doctor away");

// fs.writeFileSync("files/banana.txt","This is a fruit");

//for delete: fs.unlinkSync("files/banana.txt")



// fs.appendFileSync("files/apple.txt"," and this is a good for health")
