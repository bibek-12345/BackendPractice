const express = require('express'); //importing express module
const app = express(); //initializing express app
const path = require('path'); //importing path module

const port = 8080; //defining port number


//serving static files
app.use(express.static('public'));
//setting static files path through which we can run server from any directory
app.use(express.static(path.join(__dirname, '/public/css')));
app.use(express.static(path.join(__dirname, '/public/js')));


//setting view engine to ejs
app.set('view engine', 'ejs');
app.set(`views`, path.join(__dirname, '/views')); //makes server to run from any directory

//creating home route
app.get('/', (req, res)=>{
    res.render("home.ejs");
});

//creating hello route
app.get('/hello', (req, res)=>{
    res.send("hello");
});

//creating route for instagram profile and passing username as parameter and rendering data from json file and passing it to ejs file and displaying it and also logging it to console and handling error if username not found and rendering error ejs file.
app.get('/ig/:username', (req,res)=>{
    let {username}  = req.params;
    const instaData = require('./data.json');
    const data = instaData[username];
    if(data){
        res.render("instagram.ejs",{data});
    }else{
        res.render("error.ejs");
    }
});

//creating route for rolldice
app.get('/rolldice', (req, res)=>{
    let diceVal = Math.floor(Math.random() * 6) + 1;
    res.render("rolldice.ejs",{ diceVal });
});

//starting the server and listening on defined port
app.listen(port, ()=>{
    console.log(`server listening on port ${port}`);
});





