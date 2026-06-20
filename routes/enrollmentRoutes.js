const express = require('express');
const router = express.Router();

const { protect } = require('../middleware/authMiddleware');
const {
  createEnrollment,
  getEnrollments,
  getEnrollmentById,
  updateEnrollment,
  deleteEnrollment,
} = require('../controllers/enrollmentController');

router.post('/', protect, createEnrollment);
router.get('/', protect, getEnrollments);
router.get('/:id', protect, getEnrollmentById);
router.put('/:id', protect, updateEnrollment);
router.delete('/:id', protect, deleteEnrollment);

module.exports = router;
