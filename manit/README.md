# 🎓 MANIT Research Collaboration System

A full-stack MERN web application for Maulana Azad National Institute of Technology (MANIT) Bhopal, enabling professors and students to collaborate on research work.

---

## 🚀 Quick Start

### Prerequisites
- Node.js v18+ 
- MongoDB (local) or MongoDB Atlas URI
- npm or yarn

---

## 📁 Project Structure

```
manit/
├── server/                     # Backend (Node + Express)
│   ├── controllers/            # Business logic
│   │   ├── authController.js
│   │   ├── userController.js
│   │   ├── reportController.js
│   │   ├── blogController.js
│   │   └── collaborationController.js
│   ├── models/                 # Mongoose schemas
│   │   ├── User.js
│   │   ├── Report.js
│   │   ├── Blog.js
│   │   └── Collaboration.js
│   ├── routes/                 # Express routers
│   │   ├── authRoutes.js
│   │   ├── userRoutes.js
│   │   ├── reportRoutes.js
│   │   ├── blogRoutes.js
│   │   └── collaborationRoutes.js
│   ├── middleware/
│   │   ├── authMiddleware.js   # JWT protect, role guards
│   │   └── uploadMiddleware.js # Multer PDF config
│   ├── config/
│   │   └── seed.js             # Sample data seeder
│   ├── uploads/
│   │   └── reports/            # Stored PDF files
│   ├── server.js               # Entry point
│   ├── .env                    # Environment variables
│   └── package.json
│
└── client/                     # Frontend (React + Vite)
    ├── src/
    │   ├── pages/              # Route components
    │   │   ├── Home.jsx
    │   │   ├── Login.jsx
    │   │   ├── Register.jsx
    │   │   ├── Reports.jsx
    │   │   ├── ReportDetail.jsx
    │   │   ├── Blogs.jsx
    │   │   ├── BlogDetail.jsx
    │   │   ├── BlogEditor.jsx
    │   │   ├── Professors.jsx
    │   │   ├── ProfessorProfile.jsx
    │   │   ├── ProfessorDashboard.jsx
    │   │   ├── StudentDashboard.jsx
    │   │   ├── Profile.jsx
    │   │   └── UploadReport.jsx
    │   ├── components/
    │   │   └── CollaborationModal.jsx
    │   ├── layouts/
    │   │   └── Layout.jsx      # Navbar + Footer wrapper
    │   ├── context/
    │   │   └── AuthContext.jsx # JWT auth state
    │   ├── services/
    │   │   └── api.js          # Axios instance
    │   ├── App.jsx             # Routes
    │   ├── main.jsx
    │   └── index.css           # Tailwind + custom styles
    ├── index.html
    ├── vite.config.js
    └── package.json
```

---

## ⚙️ Setup Instructions

### 1. Clone or Extract the Project

```bash
cd manit
```

### 2. Setup Backend

```bash
cd server
npm install
```

Edit `.env` file:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/manit_research
JWT_SECRET=your_super_secret_key_here
NODE_ENV=development
```

**If using MongoDB Atlas**, replace `MONGO_URI` with your Atlas connection string.

### 3. Seed Sample Data (Optional but Recommended)

```bash
cd server
npm run seed
```

This creates:
- 3 professor accounts
- 2 student accounts
- 2 sample blog posts

**Demo Credentials:**
| Role | Email | Password |
|------|-------|----------|
| Professor | rajesh.kumar@manit.ac.in | password123 |
| Professor | priya.sharma@manit.ac.in | password123 |
| Student | aakash.verma@manit.ac.in | password123 |

### 4. Start Backend Server

```bash
cd server
npm run dev   # Development (nodemon)
# OR
npm start     # Production
```

Server runs on: http://localhost:5000

### 5. Setup Frontend

```bash
cd client
npm install
npm run dev
```

Frontend runs on: http://localhost:5173

---

## 🔗 API Endpoints

### Authentication
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | /api/auth/register | Register user | ❌ |
| POST | /api/auth/login | Login | ❌ |
| GET | /api/auth/me | Get current user | ✅ |

### Users
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | /api/users/professors | List professors | ❌ |
| GET | /api/users/professors/:id | Professor profile + reports | ❌ |
| PUT | /api/users/profile | Update own profile | ✅ |
| POST | /api/users/save-report/:id | Toggle save report | ✅ Student |
| GET | /api/users/saved-reports | Get saved reports | ✅ |
| GET | /api/users/dashboard-stats | Dashboard analytics | ✅ |

### Reports
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | /api/reports | List with filters | ❌ |
| GET | /api/reports/my-reports | Professor's own reports | ✅ Professor |
| GET | /api/reports/:id | Report detail + view count | ❌ |
| POST | /api/reports | Upload report (PDF) | ✅ Professor |
| PUT | /api/reports/:id | Update report | ✅ Professor |
| DELETE | /api/reports/:id | Delete report | ✅ Professor |
| GET | /api/reports/:id/download | Download PDF | ✅ |
| POST | /api/reports/:id/comments | Add comment | ✅ |
| DELETE | /api/reports/:id/comments/:cid | Delete own comment | ✅ |

**Tag Filtering:**
```
GET /api/reports?tags=AI,Robotics&sort=latest&page=1&limit=12
```

### Blogs
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | /api/blogs | List blogs | ❌ |
| GET | /api/blogs/my-blogs | Own blogs | ✅ |
| GET | /api/blogs/:id | Blog detail | ❌ |
| POST | /api/blogs | Create blog | ✅ |
| PUT | /api/blogs/:id | Update blog | ✅ |
| DELETE | /api/blogs/:id | Delete blog | ✅ |

### Collaborations
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | /api/collaborations | Send request | ✅ Student |
| GET | /api/collaborations | My requests | ✅ |
| PUT | /api/collaborations/:id/respond | Accept/Reject | ✅ Professor |

---

## 🎨 Features Implemented

### ✅ Authentication & Authorization
- JWT-based auth with 7-day expiry
- Role-based middleware (professor/student)
- Protected routes in frontend

### ✅ Professor Features
- Create/update profile with designation, research areas, bio
- Upload research reports (PDF only, max 20MB) via Multer
- View analytics on dashboard
- Accept/reject collaboration requests
- Post and manage blogs

### ✅ Student Features
- Browse and search research reports
- Filter by tags, domain, sort by latest/popular
- Download PDFs (with download count tracking)
- Comment on reports (delete own comments)
- Save/bookmark reports
- Send collaboration requests to professors
- Write and manage blog posts

### ✅ Tag System
- Reports and blogs both support tags
- Multi-tag filter: `?tags=AI,NLP`
- MongoDB `$in` query for efficient filtering
- Tag badge UI components

### ✅ File Storage
- Multer local storage: `/server/uploads/reports/`
- Only PDF files accepted (mime validation)
- Unique filenames with timestamps
- Express static file serving
- File cleanup on report deletion

### ✅ Search
- Full-text search in reports (title, description, tags)
- Professor search by name, department
- Blog search by title, content
- Pagination on all listings

---

## 🗄️ Database Models

### User
```js
{ name, email, password, role, department, designation, bio, researchAreas[], savedReports[] }
```

### Report
```js
{ title, description, filePath, professor, tags[], year, domain, comments[], views, downloads }
```

### Blog
```js
{ title, content, author, tags[], readTime }
```

### Collaboration
```js
{ student, professor, report, message, status: 'pending'|'accepted'|'rejected' }
```

---

## 🔧 Environment Variables

**Server (.env)**
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/manit_research
JWT_SECRET=your_secret_key_here
NODE_ENV=development
```

---

## 📦 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Vite, Tailwind CSS |
| Routing | React Router v6 |
| Forms | React Hook Form |
| HTTP | Axios |
| State | Context API |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Auth | JWT, Bcrypt |
| File Upload | Multer (local storage) |
| Icons | Lucide React |

---

## 🚀 Production Deployment

1. Build frontend: `cd client && npm run build`
2. Serve `client/dist` with Express or a CDN
3. Set `NODE_ENV=production` in server `.env`
4. Use PM2 or systemd for process management
5. Set up MongoDB Atlas for production database

---

## 📝 License

Created for MANIT Bhopal — Academic Use Only
