const express = require('express');
const router = express.Router();
const controller = require('../controllers/impactController');

router.get('/metrics', controller.metrics);

module.exports = router;
