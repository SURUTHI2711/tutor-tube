import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div>
      <div className="home-background"></div>
      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-content">
          <h1>Master New Skills with Expert-Led Video Tutorials</h1>
          <p>Unlock your potential through interactive, on-demand learning designed for busy students and professionals.</p>
          <div className="hero-buttons">
            <button className="primary-btn" onClick={() => navigate('/courses')}>Explore Courses</button>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="home-section">
        <h2>Why Choose Us</h2>
        <p>At TutorTube, we prioritize quality education with personalized learning paths, expert instructors, and flexible scheduling to fit your lifestyle.</p>
      </section>

      {/* POPULAR LEARNING PATHS */}
      <section className="home-section">
        <h2>Popular Learning Paths</h2>
        <div>
          <div>
            <h3>Web Development</h3>
            <p>Build responsive websites and applications from scratch.</p>
          </div>
          <div>
            <h3>Python</h3>
            <p>Master programming fundamentals and advanced techniques for data and automation.</p>
          </div>
          <div>
            <h3>Data Structures & Algorithms</h3>
            <p>Strengthen problem-solving skills for coding interviews and beyond.</p>
          </div>
          <div>
            <h3>AI & Machine Learning</h3>
            <p>Dive into cutting-edge technologies shaping the future of innovation.</p>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="home-section">
        <h2>How the Platform Works</h2>
        <ol>
          <li>Choose your course from our curated library.</li>
          <li>Watch engaging video lessons at your own pace.</li>
          <li>Track progress and earn certificates upon completion.</li>
        </ol>
      </section>

      {/* KEY FEATURES */}
      <section className="home-section">
        <h2>Key Platform Features</h2>
        <ul>
          <li>Interactive video player with progress tracking</li>
          <li>Personalized course recommendations</li>
          <li>Community forums for peer support</li>
          <li>Mobile-friendly access anytime, anywhere</li>
        </ul>
      </section>

      {/* TRUST BUILDING */}
      <section className="home-section">
        <h2>Trusted by Learners Worldwide</h2>
        <p>Join over 50,000 learners who have advanced their careers with TutorTube. Rated 4.8/5 by students for its effectiveness and ease of use.</p>
      </section>

      {/* FINAL CTA */}
      <section className="home-section">
        <h2>Ready to transform your future? Enroll now and start your learning journey.</h2>
        <button className="primary-btn" onClick={() => navigate('/login')}>Login</button>
      </section>
    </div>
  );
}

export default Home;
