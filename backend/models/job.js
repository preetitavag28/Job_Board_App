const mongoose = require('mongoose');
const jobSchema = new mongoose.Schema({
  title: String,
  company: String,
  location: String,
  type: String, // Full-time, Part-time, Remote
  salary: String,
  description: String,
  requirements: [String],
  postedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  createdAt: { type: Date, default: Date.now }
});
jobSchema.index({ title: 'text', description: 'text', company: 'text' });
module.exports = mongoose.model('Job', jobSchema);