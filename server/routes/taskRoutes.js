const express = require('express');
const mongoose = require('mongoose');
const router = express.Router();
const Task = require('../models/Task');

// Create
router.post('/', async (req, res) => {
  console.log('POST /api/tasks called. ReadyState:', mongoose.connection.readyState);
  try {
    const task = new Task({ text: req.body.text });
    const saved = await task.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

const fs = require('fs');

// Read all
router.get('/', async (req, res) => {
  const msg = `GET /api/tasks. ReadyState: ${mongoose.connection.readyState}, ModelDB: ${Task.db.readyState}\n`;
  fs.appendFileSync('server_debug.log', msg);
  console.log(msg);
  try {
    const tasks = await Task.find().sort({ createdAt: -1 });
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update
router.put('/:id', async (req, res) => {
  try {
    const updated = await Task.findByIdAndUpdate(
      req.params.id,
      { text: req.body.text },
      { new: true, runValidators: true }
    );
    if (!updated) return res.status(404).json({ error: 'Not found' });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Delete
router.delete('/:id', async (req, res) => {
  try {
    const removed = await Task.findByIdAndDelete(req.params.id);
    if (!removed) return res.status(404).json({ error: 'Not found' });
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
