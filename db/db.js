const mongoose = require("mongoose");


async function connectDB() {
    try {
        await mongoose.connect("mongodb://localhost:27017/TODO");
        console.log("database connected");
    } catch (e) {
        console.log("error : ", e);
    } 
}

module.exports = connectDB;