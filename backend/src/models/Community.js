const mongoose = require('mongoose');

const CommunitySchema = new mongoose.Schema({
  name: String,
  description: String,
  isVerified: { type: Boolean, default: false },
});

module.exports = mongoose.model('Community', CommunitySchema);
