const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  title:       { type: String, required: true, trim: true, maxlength: 100 },
  description: { type: String, required: true, trim: true, maxlength: 1000 },
  status:      { type: String, enum: ['In progress', 'Complete'], default: 'In progress' },
  tools:       { type: [String], default: [] },
  link:        { type: String, trim: true, default: '' },
  order:       { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('Project', projectSchema);
