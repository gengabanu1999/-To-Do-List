require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
console.log('Server Mongoose Path:', require.resolve('mongoose'));
console.log('Server Mongoose Version:', mongoose.version);
const cors = require('cors');
const taskRoutes = require('./routes/taskRoutes');

const app = express();
app.use(cors());
app.use(express.json());

// Connect DB
console.log('Attempting verify URI:', process.env.MONGO_URI);
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log('MongoDB connected');
        console.log('Connection ReadyState:', mongoose.connection.readyState);
    })
    .catch(err => console.error('MongoDB error', err));

mongoose.connection.on('error', err => console.error('Runtime Mongo Error:', err));
mongoose.connection.on('disconnected', () => console.log('Mongo Disconnected'));

// Routes
app.use('/api/tasks', taskRoutes);

app.get('/test-simple', (req, res) => res.send('Simple OK'));

app.get('/test-db', async (req, res) => {
    console.log('GET /test-db');
    try {
        const Task = require('./models/Task');
        console.log('Task Model in server.js:', Task.db.readyState);
        const tasks = await Task.find();
        res.json(tasks);
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
});

// Start
const PORT = process.env.PORT || 8000;
app.listen(PORT, () => console.log(`Server running on ${PORT}`));
