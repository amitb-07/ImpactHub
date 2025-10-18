const mongoose = require('mongoose');

const CommunityVerificationSchema = new mongoose.Schema({
  community: { type: mongoose.Schema.Types.ObjectId, ref: 'Community' },
  status: { type: String, default: 'pending' },
});

module.exports = mongoose.model('CommunityVerification', CommunityVerificationSchema);
