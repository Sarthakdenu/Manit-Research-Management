const express = require('express');
const router = express.Router();
const { sendRequest, getMyRequests, respondToRequest } = require('../controllers/collaborationController');
const { protect, studentOnly } = require('../middleware/authMiddleware');

router.post('/', protect, studentOnly, sendRequest);
router.get('/', protect, getMyRequests);
router.put('/:id/respond', protect, respondToRequest);

module.exports = router;
