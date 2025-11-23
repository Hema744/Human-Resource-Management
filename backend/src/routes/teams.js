const express = require('express');
const router = express.Router();
const controller = require('../controllers/teamsController');
const auth = require('../middlewares/auth');

router.get('/', auth, controller.list);
router.post('/', auth, controller.create);
router.put('/:id', auth, controller.update);
router.delete('/:id', auth, controller.remove);

router.post('/:teamId/assign', auth, controller.assign);
router.post('/:teamId/unassign', auth, controller.unassign);

module.exports = router;