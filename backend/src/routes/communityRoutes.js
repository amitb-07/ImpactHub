const express = require('express');
const router = express.Router();
const controller = require('../controllers/communityController');

router.get('/', controller.list);
router.post('/', controller.create);

module.exports = router;
