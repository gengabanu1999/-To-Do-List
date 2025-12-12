const mongoose = require('mongoose');
console.log('Model Task Mongoose Path:', require.resolve('mongoose'));
console.log('Model Task Mongoose Version:', mongoose.version);

const taskSchema = new mongoose.Schema({
  text: { type: String, required: true, trim: true },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Task', taskSchema);
