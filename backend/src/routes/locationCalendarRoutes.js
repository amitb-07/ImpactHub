const express = require('express');
const router = express.Router();

router.get('/', (req, res) => res.json({ message: 'Location calendar' }));

module.exports = router;
