const express = require('express');
const SavedCourse = require('../models/SavedCourse');
const auth = require('../middleware/auth');

const router = express.Router();

// Save a course
router.post('/', auth, async (req, res) => {
  try {
    const { courseId } = req.body;
    const userId = req.user.userId;

    // Check if already saved
    const existingSave = await SavedCourse.findOne({ user: userId, course: courseId });
    if (existingSave) {
      return res.status(400).json({ message: 'Course already saved' });
    }

    const savedCourse = new SavedCourse({ user: userId, course: courseId });
    await savedCourse.save();

    await savedCourse.populate('course');

    res.status(201).json({
      message: 'Course saved successfully',
      savedCourse
    });
  } catch (error) {
    console.error('Save course error:', error);
    res.status(500).json({ message: 'Server error while saving course' });
  }
});

// Get saved courses for user
router.get('/', auth, async (req, res) => {
  try {
    const userId = req.user.userId;

    const savedCourses = await SavedCourse.find({ user: userId })
      .populate('course')
      .sort({ savedAt: -1 });

    res.json(savedCourses);
  } catch (error) {
    console.error('Get saved courses error:', error);
    res.status(500).json({ message: 'Server error while fetching saved courses' });
  }
});

// Remove saved course
router.delete('/:courseId', auth, async (req, res) => {
  try {
    const { courseId } = req.params;
    const userId = req.user.userId;

    const deletedSave = await SavedCourse.findOneAndDelete({
      user: userId,
      course: courseId
    });

    if (!deletedSave) {
      return res.status(404).json({ message: 'Saved course not found' });
    }

    res.json({ message: 'Course removed from saved list' });
  } catch (error) {
    console.error('Delete saved course error:', error);
    res.status(500).json({ message: 'Server error while removing saved course' });
  }
});

module.exports = router;
