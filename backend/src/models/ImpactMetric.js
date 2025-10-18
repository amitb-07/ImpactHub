const mongoose = require('mongoose');

const ImpactMetricSchema = new mongoose.Schema({
  name: String,
  value: Number,
});

module.exports = mongoose.model('ImpactMetric', ImpactMetricSchema);
