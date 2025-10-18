const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const User = require('../models/User');

exports.register = async (req, res) => {
  // minimal placeholder
  res.json({ message: 'register endpoint' });
};

exports.login = async (req, res) => {
  res.json({ message: 'login endpoint' });
};
