const mongoose = require("mongoose");

const taskSchema = mongoose.Schema({
    title : {
        type : String,
        required : true
    },
    status : {
        type : String,
        enum : ["pending", "completed"],
        default : "pending"
    }
}, {
    timestamps : true
})

const Task = mongoose.model("task", taskSchema);

module.exports = Task;