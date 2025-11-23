const express = require('express');
const router = express.Router();
const controller = require('../controllers/logsController');
const auth = require('../middlewares/auth');

router.get('/', auth, controller.list);

module.exports = router;