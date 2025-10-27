// let n = 5;
// for(let i=0; i<n; i++){
//     console.log("hello", i);
// }
// console.log("bye");

// let args = process.argv; 
// console.log(args);
// console.log(args.length);

// for(let i=2;i<args.length;i++){
//     console.log("hello to ", args[i]);
// }


// const math = require('./math');
// console.log(math);
// console.log(math.sum(2,2));
// console.log(math.pi);

// const fruitsInfo = require('./Fruits');
// console.log(fruitsInfo[0].name);


// const figlet = require('figlet');

// figlet("Fuck You !!!", function (err, data) {
//   if (err) {
//     console.log("Something went wrong...");
//     console.dir(err);
//     return;
//   }
//   console.log(data);
// });

//we use import which is new es6 feature

// import {sum, pi} from "./math.js";

// console.log(sum(1,2));
// console.log(pi);

import { generate} from "random-words";


console.log(generate());



