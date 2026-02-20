const mongoose = require('mongoose');

const blogSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  content: { type: String, required: true },
  author: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  tags: [{ type: String, lowercase: true, trim: true }],
  readTime: { type: Number, default: 0 }
}, { timestamps: true });

blogSchema.pre('save', function (next) {
  const words = this.content.split(' ').length;
  this.readTime = Math.ceil(words / 200);
  next();
});

blogSchema.index({ tags: 1 });
blogSchema.index({ title: 'text', content: 'text' });

module.exports = mongoose.model('Blog', blogSchema);
