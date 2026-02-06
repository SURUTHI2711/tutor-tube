import { Link } from "react-router-dom";

function CourseCard({ course }) {
  return (
    <div className="course-card fade-in">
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

        <Link to={`/course/${course.id}`}>
          <button className="primary-btn">Start Learning</button>
        </Link>
      </div>
    </div>
  );
}

export default CourseCard;
