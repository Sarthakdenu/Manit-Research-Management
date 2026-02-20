const express = require('express');
const router = express.Router();
const {
  getReports, getReportById, createReport, updateReport,
  deleteReport, downloadReport, addComment, deleteComment, getMyReports
} = require('../controllers/reportController');
const { protect, professorOnly } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

router.get('/', getReports);
router.get('/my-reports', protect, professorOnly, getMyReports);
router.get('/:id', getReportById);
router.post('/', protect, professorOnly, upload.single('file'), createReport);
router.put('/:id', protect, professorOnly, upload.single('file'), updateReport);
router.delete('/:id', protect, professorOnly, deleteReport);
router.get('/:id/download', protect, downloadReport);
router.post('/:id/comments', protect, addComment);
router.delete('/:id/comments/:commentId', protect, deleteComment);

module.exports = router;
