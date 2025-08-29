const fs = require('fs')
// fs.writeFileSync('show.txt',"nodejs")
const path = require('path')

const myFolder = path.join(__dirname,'myfolder')
console.log(myFolder);

for(let i = 0; i < 3; i++){
    fs.writeFileSync(`${myFolder}/shows${i}.txt`,"this is file no. :" + i)
}

fs.readdir(myFolder,(err,item) =>{
    console.log('item',item);
    item.forEach((file)=>{
        console.log('file',file);
        
    })
    
})
