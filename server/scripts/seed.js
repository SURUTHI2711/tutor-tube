require('dotenv').config();
const mongoose = require('mongoose');
const Course = require('../models/Course');

// Course data from frontend
const coursesData = [
  {
    title: "Advanced React",
    category: "Web Development",
    subject: "Web Development",
    level: "Advanced",
    duration: "10",
    thumbnail: "https://images.unsplash.com/photo-1633356122544-f134324a6cee",
    video: "https://www.youtube.com/watch?v=bMknfKXIFA8",
    topics: ["Components", "State Management", "Hooks", "Routing"],
    lessons: ["Introduction to React", "Building Components", "State and Props", "Advanced Hooks"],
    tip: "Practice building small projects to master React concepts."
  },
  {
    title: "Python for Beginners",
    category: "Programming",
    subject: "Programming",
    level: "Beginner",
    duration: "8",
    thumbnail: "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
    video: "https://www.youtube.com/watch?v=_uQrJ0TkZlc",
    topics: ["Variables", "Loops", "Functions", "Data Structures"],
    lessons: ["Python Basics", "Control Structures", "Functions and Modules", "Working with Data"],
    tip: "Start with simple scripts and gradually build complexity."
  },
  {
    title: "Machine Learning Fundamentals",
    category: "AI & ML",
    subject: "AI & ML",
    level: "Intermediate",
    duration: "12",
    thumbnail: "https://images.unsplash.com/photo-1555949963-aa79dcee981c",
    video: "https://www.youtube.com/watch?v=GwIo3gDZCVQ",
    topics: ["Supervised Learning", "Unsupervised Learning", "Neural Networks", "Model Evaluation"],
    lessons: ["Introduction to ML", "Data Preprocessing", "Training Models", "Deployment"],
    tip: "Experiment with datasets on platforms like Kaggle."
  },
  {
    title: "Full Stack MERN",
    category: "Web Development",
    subject: "Web Development",
    level: "Advanced",
    duration: "15",
    thumbnail: "https://images.unsplash.com/photo-1518770660439-4636190af475",
    video: "https://www.youtube.com/watch?v=7CqJlxBYj-M",
    topics: ["MongoDB", "Express.js", "React", "Node.js"],
    lessons: ["Backend with Node", "Database with MongoDB", "Frontend with React", "Full Integration"],
    tip: "Build end-to-end projects to understand the full stack."
  },
  {
    title: "React for Beginners",
    category: "Web Development",
    subject: "Frontend",
    level: "Beginner",
    duration: "10",
    thumbnail: "https://images.unsplash.com/photo-1633356122544-f134324a6cee",
    video: "https://www.youtube.com/watch?v=bMknfKXIFA8",
    topics: ["JSX", "Components", "Props", "State"],
    lessons: ["Intro to React", "Components", "Props & State", "Simple Project"],
    tip: "Practice by building small UI components."
  },
  {
    title: "JavaScript Mastery",
    category: "Programming",
    subject: "JavaScript",
    level: "Intermediate",
    duration: "12",
    thumbnail: "https://javascript-mastery.s3.amazonaws.com/assets/content/courses/1738136691927/thumbnail/Complete%20Path%20to%20JavaScript%20Mastery.png",
    video: "https://www.youtube.com/watch?v=PkZNo7MFNFg",
    topics: ["Closures", "Promises", "Async/Await", "ES6"],
    lessons: ["Basics Review", "Async JS", "Advanced Concepts", "Mini Projects"],
    tip: "Understand concepts instead of memorizing syntax."
  },
  {
    title: "Data Structures & Algorithms",
    category: "Computer Science",
    subject: "DSA",
    level: "Advanced",
    duration: "20",
    thumbnail: "https://images.unsplash.com/photo-1516259762381-22954d7d3ad2",
    video: "https://www.youtube.com/watch?v=8hly31xKli0",
    topics: ["Arrays", "Linked List", "Trees", "Graphs"],
    lessons: ["Basics", "Recursion", "Advanced DSA", "Problem Solving"],
    tip: "Solve problems daily on coding platforms."
  },
  {
    title: "UI/UX Design Basics",
    category: "Design",
    subject: "UI/UX",
    level: "Beginner",
    duration: "6",
    thumbnail: "https://images.unsplash.com/photo-1587440871875-191322ee64b0",
    video: "https://www.youtube.com/watch?v=_HPpY-QyUHM",
    topics: ["Color Theory", "Typography", "Layouts", "Figma"],
    lessons: ["Design Basics", "Wireframing", "Prototyping", "UI Project"],
    tip: "Good design improves user experience."
  },
  {
    title: "Node.js Backend Development",
    category: "Web Development",
    subject: "Backend",
    level: "Intermediate",
    duration: "14",
    thumbnail: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d",
    video: "https://www.youtube.com/watch?v=Oe421EPjeBE",
    topics: ["Express", "APIs", "Middleware", "Auth"],
    lessons: ["Node Basics", "REST APIs", "JWT Auth", "Backend Project"],
    tip: "Learn how servers handle requests."
  },
  {
    title: "Database Design with MongoDB",
    category: "Database",
    subject: "MongoDB",
    level: "Intermediate",
    duration: "9",
    thumbnail: "https://images.unsplash.com/photo-1544383835-bda2bc66a55d",
    video: "https://www.youtube.com/watch?v=-56x56UppqQ",
    topics: ["Collections", "Schemas", "CRUD", "Indexes"],
    lessons: ["Mongo Basics", "CRUD Ops", "Relationships", "Optimization"],
    tip: "Design schema before coding."
  },
  {
    title: "DevOps Fundamentals",
    category: "Cloud & DevOps",
    subject: "DevOps",
    level: "Beginner",
    duration: "7",
    thumbnail: "https://images.unsplash.com/photo-1591696331111-ef9586a5b17a?auto=format&fit=crop&w=1600&q=80",
    video: "https://www.youtube.com/watch?v=9pZ2xmsSDdo",
    topics: ["CI/CD", "Docker", "Cloud", "Linux"],
    lessons: ["DevOps Intro", "Docker", "CI/CD Pipelines", "Deployment"],
    tip: "Automation is the key skill in DevOps."
  }
];

async function seedDatabase() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/tutortube', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('Connected to MongoDB');

    // Clear existing courses
    await Course.deleteMany({});
    console.log('Cleared existing courses');

    // Insert new courses
    const courses = await Course.insertMany(coursesData);
    console.log(`Seeded ${courses.length} courses successfully`);

    console.log('Database seeding completed!');
  } catch (error) {
    console.error('Error seeding database:', error);
  } finally {
    await mongoose.connection.close();
    console.log('Database connection closed');
  }
}

// Run the seed function
seedDatabase();
