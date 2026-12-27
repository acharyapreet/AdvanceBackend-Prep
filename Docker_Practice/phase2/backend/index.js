const express = require('express');
const dotenv = require('dotenv');
dotenv.config();
const PORT = process.env.PORT || 5000
const app = express();

app.get('/', (req, res)=>{
    res.status(200).json({
        message : "hello"
    });
});

app.listen(PORT, ()=>{
    console.log("server running");
})