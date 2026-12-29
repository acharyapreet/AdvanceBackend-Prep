const express = require('express');
const app = express();
const dotenv = require('dotenv');
dotenv.config();
PORT = process.env.PORT || 5000
app.get('/', (req, res)=>{
    res.status(200).json({
        message : "hello"
    });
});

app.listen(PORT,'0.0.0.0', ()=>{
    console.log("server running");
})