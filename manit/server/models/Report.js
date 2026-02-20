const mongoose = require('mongoose');

const commentSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  userName: { type: String, required: true },
  text: { type: String, required: true, maxlength: 1000 },
  createdAt: { type: Date, default: Date.now }
});

const reportSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  description: { type: String, required: true },
  filePath: { type: String, required: true },
  professor: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  tags: [{ type: String, lowercase: true, trim: true }],
  year: { type: Number },
  domain: { type: String, default: '' },
  comments: [commentSchema],
  views: { type: Number, default: 0 },
  downloads: { type: Number, default: 0 }
}, { timestamps: true });

reportSchema.index({ tags: 1 });
reportSchema.index({ title: 'text', description: 'text', domain: 'text' });

module.exports = mongoose.model('Report', reportSchema);
