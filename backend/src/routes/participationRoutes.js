const express = require('express');
const router = express.Router();
const controller = require('../controllers/participationController');

router.post('/join', controller.join);

module.exports = router;
