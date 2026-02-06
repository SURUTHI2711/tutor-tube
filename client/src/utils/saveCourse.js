// Save a course to localStorage
export const saveCourse = (course) => {
  const savedCourses =
    JSON.parse(localStorage.getItem("savedCourses")) || [];

  // avoid duplicates
  if (!savedCourses.find(c => c.id === course.id)) {
    localStorage.setItem(
      "savedCourses",
      JSON.stringify([...savedCourses, course])
    );
  }
};

// Get all saved courses
export const getSavedCourses = () => {
  return JSON.parse(localStorage.getItem("savedCourses")) || [];
};
