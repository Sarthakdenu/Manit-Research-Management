const express = require('express');
const router = express.Router();
const { getProfessors, getProfessorById, updateProfile, saveReport, getSavedReports, getDashboardStats } = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');

router.get('/professors', getProfessors);
router.get('/professors/:id', getProfessorById);
router.put('/profile', protect, updateProfile);
router.post('/save-report/:reportId', protect, saveReport);
router.get('/saved-reports', protect, getSavedReports);
router.get('/dashboard-stats', protect, getDashboardStats);

module.exports = router;
