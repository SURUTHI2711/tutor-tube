import { useParams } from "react-router-dom";
import courses from "../data/courses";
import { getEmbedUrl } from "../utils/videoPlayer";
import { useState, useEffect } from "react";

function CourseDetails() {
  const { id } = useParams();
  const course = courses.find(c => c.id === Number(id));

  const [saved, setSaved] = useState(false);
  const [checkedTopics, setCheckedTopics] = useState([]);

  // ✅ Check saved courses (page refresh safe)
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("savedCourses")) || [];
    if (stored.find(c => c.id === course?.id)) {
      setSaved(true);
    }
  }, [course]);

  // ✅ Load checked topics from localStorage
  useEffect(() => {
    const storedProgress = JSON.parse(localStorage.getItem(`courseProgress_${course?.id}`)) || [];
    setCheckedTopics(storedProgress);

    // ✅ Mark as "started" if it's a saved course
    if (course) {
      const saved = JSON.parse(localStorage.getItem("savedCourses")) || [];
      if (saved.find(c => c.id === course.id)) {
        const started = JSON.parse(localStorage.getItem("startedCourses")) || [];
        if (!started.includes(course.id)) {
          started.push(course.id);
          localStorage.setItem("startedCourses", JSON.stringify(started));
        }
      }
    }
  }, [course]);

  if (!course) return <p>Course not found</p>;

  const saveCourse = () => {
    let stored = JSON.parse(localStorage.getItem("savedCourses")) || [];

    if (!stored.find(c => c.id === course.id)) {
      stored.push(course);
      localStorage.setItem("savedCourses", JSON.stringify(stored));
      setSaved(true);

      // Also mark as started since they are viewing it
      const started = JSON.parse(localStorage.getItem("startedCourses")) || [];
      if (!started.includes(course.id)) {
        started.push(course.id);
        localStorage.setItem("startedCourses", JSON.stringify(started));
      }
    }
  };

  const handleToggleTopic = (topic) => {
    let updated = [...checkedTopics];
    if (updated.includes(topic)) {
      updated = updated.filter(t => t !== topic);
    } else {
      updated.push(topic);
    }
    setCheckedTopics(updated);
    localStorage.setItem(`courseProgress_${course.id}`, JSON.stringify(updated));
  };

  return (
    <div className="details-page">

      {/* 🎓 Course Banner */}
      <img
        className="details-img"
        src={course.thumbnail}
        alt={course.title}
      />

      <h2>{course.title}</h2>

      <p className="meta">
        {course.subject} • {course.level} • ⏱ {course.duration} mins
      </p>

      {/* ❤️ Save Course */}
      <button className="save-btn" onClick={saveCourse}>
        {saved ? "❤️ Saved Course" : "🤍 Save Course"}
      </button>

      <section className="info-card">
        <h3>What You Will Learn</h3>
        <ul>
          {course.topics.map((topic, idx) => (
            <li key={idx}>
              <input
                type="checkbox"
                checked={checkedTopics.includes(topic)}
                onChange={() => handleToggleTopic(topic)}
              />{" "}
              {topic}
            </li>
          ))}
        </ul>
      </section>

      {/* 🧠 Learning Steps */}
      <section className="info-card">
        <h3>Lesson Flow</h3>
        <ol>
          {course.lessons.map((lesson, i) => (
            <li key={i}>{lesson}</li>
          ))}
        </ol>
      </section>

      {/* 🎥 Course Video */}
      <div className="video-wrapper">
        <iframe
          src={getEmbedUrl(course.video)}
          title={`${course.title} lecture video`}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>

      {/* 💡 Instructor Tip */}
      <p className="tip">💡 {course.tip}</p>

    </div>
  );
}

export default CourseDetails;
