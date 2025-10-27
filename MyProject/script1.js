//using require
// var giveMeAJoke = require('give-me-a-joke');
// // To get a random dad joke
// giveMeAJoke.getRandomDadJoke (function(joke) {
//     console.log(joke);
// });

//conveting above code to es6 module syntax
import giveMeAJoke from 'give-me-a-joke';
// To get a random dad joke
giveMeAJoke.getRandomDadJoke (function(joke) {
    console.log(joke);
});