const mongoose = require('mongoose');

const RatingSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  score: Number,
  targetType: String,
  targetId: mongoose.Schema.Types.ObjectId,
});

module.exports = mongoose.model('Rating', RatingSchema);
