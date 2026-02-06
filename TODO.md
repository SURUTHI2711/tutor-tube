# TODO List for Task: Transform Frontend-Only React App to Full MERN Stack

- [ ] Create server directory structure with Node.js/Express backend
- [ ] Set up server/package.json with dependencies (express, mongoose, bcryptjs, jsonwebtoken, cors, dotenv)
- [ ] Create server/server.js with Express setup and MongoDB connection (localhost:27017)
- [ ] Create Mongoose models: User, Course, SavedCourse
- [ ] Implement JWT authentication middleware
- [ ] Create authentication routes: POST /api/auth/register, POST /api/auth/login
- [ ] Create courses API routes: GET /api/courses, GET /api/courses/:id
- [ ] Create saved courses API routes: POST /api/saved-courses, GET /api/saved-courses, DELETE /api/saved-courses/:id
- [x] Create seed script to populate MongoDB with existing course data
- [x] Update client/package.json to add proxy for API requests
- [ ] Update client/src/App.js to use JWT tokens instead of localStorage for auth
- [ ] Update client/src/pages/Login.js to use API calls for authentication
- [ ] Update client/src/utils/saveCourse.js to use API calls for saving courses
- [ ] Update components that fetch courses to use API instead of static data
- [ ] Test MongoDB connection and API endpoints
- [ ] Test full frontend-backend integration
