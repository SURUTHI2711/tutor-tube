import courses from "../data/courses";
import CourseCard from "../components/CourseCard";
import { useState } from "react";

function Courses() {
  const [search, setSearch] = useState("");

  // 🔍 Filter courses by title
  const filteredCourses = courses.filter(course =>
    course.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      {/* Search Bar */}
      <div style={{ textAlign: 'center', padding: '20px' }}>
        <input
          className="search"
          placeholder="Search courses..."
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      {/* 📚 COURSES GRID */}
      <div className="grid">
        {filteredCourses.map(course => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>
    </div>
  );
}

export default Courses;
