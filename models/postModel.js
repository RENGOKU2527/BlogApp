const mongoose = require('mongoose');

const postSchema = new mongoose.Schema(
  {
    title: { type: String },
    body: { type: String, required: true },
    user: { type: String },
    comments: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Comment' }],
    likes: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Like' }],
  },
  { timestamps: true }
);

module.exports = mongoose.model('Post', postSchema);

