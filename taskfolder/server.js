const express = require('express');
const path = require('path');

//creat server
const app = express();
const PORT = 3000;

//middleware
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(express.static(path.join(__dirname,'public')));

//setup EJS
app.set('view engine','ejs');
app.set('views',path.join(__dirname,"views"));


//routes
const {endpoints} = require('./endPoints');




app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});

module.exports = {app};