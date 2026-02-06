const mongoose = require('mongoose');

const savedCourseSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  course: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Course',
    required: true
  },
  savedAt: {
    type: Date,
    default: Date.now
  }
});

// Ensure a user can't save the same course twice
savedCourseSchema.index({ user: 1, course: 1 }, { unique: true });

module.exports = mongoose.model('SavedCourse', savedCourseSchema);
