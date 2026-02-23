const express = require('express');
const Task = require('../models/Tasks');
const protect = require('../middleware/authMiddleware');

const router = express.Router();

//CREATE TASK
router.post("/",protect, async(req,res)=>{
    try {
        const {title, description} = req.body;

        const task = await Task.create({
            title: title,
            description: description,
            user: req.user._id
        });

        res.status(201).json(task);

    } catch (error) {
        res.status(500).json({ message: error.message});
    }
});

// GET ALL TASKS (of logged-in user)
router.get("/",protect ,async (req,res)=>{
    try {
        const tasks = await Task.find({user: req.user._id});    //array
        res.json(tasks);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
})

// UPDATE TASK
router.put('/:id',protect, async(req,res)=>{
    try {
        const task = await Task.findById(req.params.id);  //req.params.id is task id
        
        if (!task) {
            return res.status(404).json({message: "Task not found"});
        }

        if (task.user.toString() !== req.user._id.toString()) {
            return res.status(401).json({message: "Not authorized"});
        }
        
        task.title = req.body.title || task.title;  //updating the task fields
        task.description = req.body.description || task.description;
        task.status = req.body.status || task.status;

        const updatedTask = await task.save();
        res.json(updatedTask);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
})

// DELETE TASK
router.delete('/:id', protect , async(req,res)=>{
    try {
        const task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).json({message: "task not found"});
        }
        if(task.user.toString() !== req.user._id.toString()){
            return res.status(401).json({message: "Not authorized"});
        }

        await task.deleteOne();
        res.json({message: "Task deleted"});
    } catch (error) {
        res.status(500).json({message: error.message});
    }
})

module.exports = router;