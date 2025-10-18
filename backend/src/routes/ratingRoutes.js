const express = require('express');
const router = express.Router();
const controller = require('../controllers/ratingController');

router.post('/', controller.rate);

module.exports = router;
