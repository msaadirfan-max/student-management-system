const express = require('express');
const {
  getStudents,
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent,
} = require('../controllers/studentController');

const router = express.Router();

// GET all students
router.get('/', getStudents);

// GET single student by ID
router.get('/:id', getStudentById);

// POST create a new student
router.post('/', createStudent);

// PUT update student by ID
router.put('/:id', updateStudent);

// DELETE student by ID
router.delete('/:id', deleteStudent);

module.exports = router;
