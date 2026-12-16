const mongoose = require('mongoose');

const messageSchema = new mongoose.Schema({
  name:    { type: String, required: true, trim: true, minlength: 2, maxlength: 80 },
  email:   { type: String, required: true, trim: true, lowercase: true, maxlength: 120 },
  message: { type: String, required: true, trim: true, minlength: 5, maxlength: 2000 },
  read:    { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model('Message', messageSchema);
