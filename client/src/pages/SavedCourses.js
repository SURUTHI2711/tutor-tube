import CourseCard from "../components/CourseCard";
import { Link } from "react-router-dom";

function SavedCourses() {
  const savedCourses =
    JSON.parse(localStorage.getItem("savedCourses")) || [];
  const startedCourseIds = JSON.parse(localStorage.getItem("startedCourses")) || [];

  const getProgressCount = (courseId) => {
    const progress = JSON.parse(localStorage.getItem(`courseProgress_${courseId}`)) || [];
    return progress.length;
  };

  const getTotalTopics = (course) => course.topics.length;

  return (
    <div className="container">
      <div className="home-background"></div>
      <h2 style={{ textAlign: "center", margin: "20px 0" }}>❤️ Saved Courses</h2>

      {savedCourses.length === 0 ? (
        <div style={{ textAlign: "center", marginTop: "50px" }}>
          <p>No saved courses yet. Go to courses and save some!</p>
          <Link to="/courses">
            <button className="primary-btn">Explore Courses</button>
          </Link>
        </div>
      ) : (
        <div className="grid">
          {savedCourses.map(course => {
            const progress = getProgressCount(course.id);
            const isStarted = startedCourseIds.includes(course.id) || progress > 0;
            const total = getTotalTopics(course);
            const percentage = total > 0 ? Math.round((progress / total) * 100) : 0;

            return (
              <div key={course.id} className="course-card fade-in">
                <div className="image-wrap">
                  <img src={course.thumbnail} alt={course.title} />
                  <span className="time-badge">🎥 {course.duration} hrs</span>
                </div>

                <div className="card-body">
                  <h3>{course.title}</h3>
                  <p>{course.category}</p>

                  <span className={`level ${course.level.toLowerCase()}`}>
                    {course.level}
                  </span>

                  <div style={{ margin: "10px 0" }}>
                    <p style={{ fontSize: "14px" }}>
                      {isStarted ? `Status: Watching (${percentage}%)` : "Status: Not Started"}
                    </p>
                  </div>

                  <Link to={`/course/${course.id}`}>
                    <button className="primary-btn" style={{ width: "100%" }}>
                      {isStarted ? "Continue Watching" : "Start Learning"}
                    </button>
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default SavedCourses;
