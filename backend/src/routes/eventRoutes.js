const express = require('express');
const router = express.Router();
const controller = require('../controllers/eventController');

router.get('/', controller.list);
router.post('/', controller.create);

module.exports = router;
