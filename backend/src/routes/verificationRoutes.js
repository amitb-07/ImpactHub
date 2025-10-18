const express = require('express');
const router = express.Router();
const controller = require('../controllers/verificationController');

router.post('/verify', controller.verify);

module.exports = router;
