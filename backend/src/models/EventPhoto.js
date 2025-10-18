const mongoose = require('mongoose');

const EventPhotoSchema = new mongoose.Schema({
  event: { type: mongoose.Schema.Types.ObjectId, ref: 'Event' },
  url: String,
});

module.exports = mongoose.model('EventPhoto', EventPhotoSchema);
