const mongoose = require('mongoose');
require('dotenv').config();

const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/todolist';
console.log('Connecting to:', uri);

mongoose.connect(uri)
    .then(async () => {
        console.log('Connected!');
        try {
            const Task = require('./models/Task');
            const count = await Task.countDocuments();
            console.log('Task count:', count);

            const task = new Task({ text: 'Test Model' });
            const saved = await task.save();
            console.log('Inserted:', saved._id);

            await Task.findByIdAndDelete(saved._id);
            console.log('Deleted');

            process.exit(0);
        } catch (e) {
            console.error('Operation failed:', e);
            process.exit(1);
        }
    })
    .catch(err => {
        console.error('Connection failed:', err);
        process.exit(1);
    });
