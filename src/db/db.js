const mongoose = require('mongoose');

async function connectdb(){

    await mongoose.connect("mongodb+srv://om:JutW6q0ga4l8Ke7Ks%3E@backendtest.v9sf5p1.mongodb.net/omraje")
        console.log("connected to db")
   

}

module.exports = connectdb;
