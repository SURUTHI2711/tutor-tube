import React from "react";
import { Link } from "react-router-dom";

function MyLearning() {
  const allCourses = JSON.parse(localStorage.getItem("savedCourses")) || [];
  const startedCourseIds = JSON.parse(localStorage.getItem("startedCourses")) || [];

  const getProgressCount = (courseId) => {
    const progress = JSON.parse(localStorage.getItem(`courseProgress_${courseId}`)) || [];
    return progress.length;
  };

  // Filter for courses that have at least one topic completed OR are marked as started
  const watchingCourses = allCourses.filter(course => 
    getProgressCount(course.id) > 0 || startedCourseIds.includes(course.id)
  );

  const getTotalTopics = (course) => course.topics.length;

  return (
    <div className="container">
      <div className="home-background"></div>
      <h2 style={{ textAlign: "center", margin: "20px 0" }}>📺 Currently Watching</h2>

      {watchingCourses.length === 0 ? (
        <div style={{ textAlign: "center", marginTop: "50px" }}>
          <p>You haven't started watching any courses yet. Check your Saved Courses or Explore new ones!</p>
          <div style={{ display: "flex", gap: "10px", justifyContent: "center", marginTop: "20px" }}>
            <Link to="/saved">
              <button className="secondary-btn">View Saved</button>
            </Link>
            <Link to="/courses">
              <button className="primary-btn">Explore Courses</button>
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid">
          {watchingCourses.map((course) => {
            const progressCount = getProgressCount(course.id);
            const totalTopics = getTotalTopics(course);
            const percentage = totalTopics > 0 ? Math.round((progressCount / totalTopics) * 100) : 0;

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

                  <div style={{ margin: "15px 0" }}>
                    <p style={{ fontSize: "14px", marginBottom: "5px" }}>
                      Overall Progress: {progressCount}/{totalTopics} topics ({percentage}%)
                    </p>
                    <div style={{ 
                      width: "100%", 
                      backgroundColor: "#e0e0e0", 
                      borderRadius: "10px", 
                      height: "10px" 
                    }}>
                      <div style={{ 
                        width: `${percentage}%`, 
                        backgroundColor: "#6fcf97", 
                        borderRadius: "10px", 
                        height: "100%",
                        transition: "width 0.3s ease"
                      }}></div>
                    </div>
                  </div>

                  <Link to={`/course/${course.id}`}>
                    <button className="primary-btn" style={{ width: "100%" }}>
                      Continue Watching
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

export default MyLearning;
