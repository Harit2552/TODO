const express = require("express");
const Task = require("../models/tasks");

const router = express.Router();

router.get("/tasks", async (req, res) => {

    try {
        const allTasks = await Task.find({});

        res.status(200).json(allTasks);    
    } catch (err) {
        res.status(500).send({ message : err});
    }
})

router.post("/tasks", async (req, res) => {
    try {
        const request = req.body;

        const task = new Task(request);

        await task.save();

        res.status(201).json({ message : "task added", task});
    } catch(e) {
        res.status(500).json({ message : e.message });
    }
})

router.put("/tasks/:id", async (req, res) => {
    try {
        const taskID = req.params.id;

        const data = req.body;

        const newData = await Task.findByIdAndUpdate(taskID, data, { new : true });

        res.status(201).json({ message : "data updated", newData});

    } catch (err) {
        res.status(500).json({ message : err.message });
    }
})

router.delete("/tasks/:id", async (req, res) => {
    try {
        const taskID = req.params.id;

        const task = await Task.findByIdAndDelete(taskID);

        if (!task) {
            return res.status(404).json({ message: "Task not found" });
        }

        res.status(200).json({ message : "task deleted", task});
    } catch (err) {
        res.status(500).json({ message : err.message });
    }
})

module.exports = router;


// Routes:

// GET /tasks
// POST /tasks
// PUT /tasks/:id
// DELETE /tasks/:id