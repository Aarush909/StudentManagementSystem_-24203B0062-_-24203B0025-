const express = require('express');
const router = express.Router();

const { protect } = require('../middleware/authMiddleware');
const {
  createTeacher,
  getTeachers,
  getTeacherById,
  updateTeacher,
  deleteTeacher,
} = require('../controllers/teacherController');

router.post('/', protect, createTeacher);
router.get('/', protect, getTeachers);
router.get('/:id', protect, getTeacherById);
router.put('/:id', protect, updateTeacher);
router.delete('/:id', protect, deleteTeacher);

module.exports = router;
