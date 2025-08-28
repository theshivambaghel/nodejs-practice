// non global 
let myFile = require('fs')
myFile.writeFileSync('coremodule.txt','Nodejs core module work')

// global module
console.log('data');
