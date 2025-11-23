const express = require('express');
const router = express.Router();

router.use('/auth', require('./auth'));
router.use('/employees', require('./employees'));
router.use('/teams', require('./teams'));
router.use('/logs', require('./logs'));

module.exports = router;