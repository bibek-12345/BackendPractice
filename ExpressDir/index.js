const express = require('express');
const app = express();
let port = 3000; 


app.listen(port,()=>{
    console.log(`app is listening on port ${port}`);
});

// app.use((req,res) => {
//     // console.log(req);
//     console.log("request received");
//     let code = "<h1>Fruits</h1><ul><li>apple</li><li>orange</li></ul>";
//     res.send(code);
// });

app.get('/', (req, res) => {
    res.send("hello i am root path");
});

// app.get('/:username/:id', (req, res) => {
//     let {username, id} = req.params;
//     res.send(`Welcome to the page of ${username}`);
// });

app.get('/:username/:id', (req, res) => {
    let {username, id} = req.params;
    let htmlStr = `<h1>Welcome to the page of ${username}</h1>`;
    res.send(htmlStr);
});


// app.get("/search",(req,res)=>{
//     let {q} = req.query;
//     res.send(`Search results for query: ${q}`);
// });

app.get("/search",(req,res)=>{
    let {q} = req.query;
    if(!q) {
        res.send("<h1>Please provide a search query</h1>");
    }
    let htmlStr1 = `<h1>Search Results for query is ${q}</h1>`;
    res.send(htmlStr1);
});

