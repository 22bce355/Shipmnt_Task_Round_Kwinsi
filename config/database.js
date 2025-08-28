const mongoose = require('mongoose');
require("dotenv").config();

exports.connect = () =>{
    mongoose.connect(process.env.DATABASE_URL,{
        useNewUrlParser:true,
        useUnifiedTopology:true
    })
    .then(()=>{
        console.log("Database connection success!");
    })
    .catch((err)=>{
        console.log("connection issue");
        process.exit(1);
    })
}