# 🎯 InterviewMaster

**AI-Powered Interview Preparation Platform**

Transform your interview preparation with AI-driven insights, personalized strategies, and comprehensive question banks.

[![Demo](https://img.shields.io/badge/Demo-Live-brightgreen?style=flat-square)](http://localhost:5173)
![Build Status](https://img.shields.io/badge/Status-Active-green?style=flat-square)
![License](https://img.shields.io/badge/License-MIT-blue?style=flat-square)
![Version](https://img.shields.io/badge/Version-1.0.0-brightblue?style=flat-square)

---

## 📸 Overview

**InterviewMaster** is a full-stack web application that leverages Google's Gemini AI to analyze your resume and target job description, generating a comprehensive, personalized interview preparation report.

### ✨ Key Features

- 🤖 **AI-Powered Analysis** - Google Gemini 2.0 Flash for intelligent insights
- 📝 **Resume Upload** - Extract and analyze resume content from PDF files
- 🎓 **Custom Preparation Plans** - Day-by-day interview preparation roadmap
- 📊 **Match Score** - Get a percentage score of how well you fit the job
- 🔧 **Technical Questions** - 8-10 role-specific technical interview questions with model answers
- 💬 **Behavioral Questions** - 5-7 behavioral questions aligned with STAR method
- 🚨 **Skill Gap Analysis** - Identify missing skills and their importance level
- 🔐 **Secure Authentication** - JWT-based user authentication with password hashing
- 📱 **Responsive Design** - Beautiful UI optimized for all devices

---

## 🚀 Quick Start

### Prerequisites

- **Node.js** (v16+)
- **npm** or **yarn**
- **MongoDB** (local or cloud)
- **Google Gemini API Key** (free tier available at [ai.google.dev](https://ai.google.dev))

### Installation

```bash
# Clone the repository
git clone https://github.com/sharanshjha/interview-master.git
cd interview-master

# Install Backend Dependencies
cd Backend
npm install

# Install Frontend Dependencies
cd ../Frontend
npm install
```

### Configuration

**Backend Setup - Create `.env` file in `/Backend` directory:**

```env
# MongoDB Connection
MONGO_URI=mongodb://localhost:27017/interview-master

# JWT Secret
JWT_SECRET=your_super_secret_jwt_key_change_this_12345

# Google Gemini API
GOOGLE_GENAI_API_KEY=your_google_gemini_api_key

# Server Port
PORT=3000
```

**Get your free API key:** https://ai.google.dev/aistudio

### Running the Application

**Terminal 1 - Backend:**
```bash
cd Backend
npm run dev
# Server runs on http://localhost:3000
```

**Terminal 2 - Frontend:**
```bash
cd Frontend
npm run dev
# Application runs on http://localhost:5173
```

### Access the App

Open your browser and navigate to:
```
http://localhost:5173
```

---

## 💡 How It Works

### 1. **Register & Login**
- Create your account with email and password
- Secure JWT-based authentication
- Tokens stored in localStorage for persistence

### 2. **Create Interview Report**
- **Provide Job Description**: Paste the target job posting
- **Upload Resume**: PDF file containing your experience (optional)
- **Add Self Description**: Brief background if no resume (optional, but at least one required)

### 3. **AI Analysis**
- Google Gemini analyzes your profile vs. job requirements
- Generates comprehensive interview strategy in 20-30 seconds

### 4. **Review Report**
- **Match Score** (0-100): How well you fit the job
- **Technical Questions**: Role-specific technical questions with detailed answers
- **Behavioral Questions**: Industry-standard questions with best practices
- **Skill Gaps**: Missing skills ranked by importance
- **Preparation Plan**: Day-by-day study schedule optimized for your gaps

### 5. **Prepare & Practice**
- Study model answers
- Follow the preparation roadmap
- Track your progress through multiple reports

---

## 🏗️ Architecture

### Technology Stack

| Layer | Technology | Version |
|-------|-----------|---------|
| **Frontend** | React | 19.2.0 |
| **Build Tool** | Vite | 7.3.1 |
| **Router** | React Router | 7.13.0 |
| **HTTP Client** | Axios | 1.13.5 |
| **Styling** | SCSS | 1.97.3 |
| **Backend** | Express.js | 5.2.1 |
| **Database** | MongoDB | 9.2.1 (Mongoose) |
| **Authentication** | JWT + bcryptjs | 9.0.3 |
| **AI** | Google Gemini 2.0 Flash | Latest |
| **PDF Processing** | pdf-parse | 2.4.5 |
| **File Upload** | Multer | 2.0.2 |

### Project Structure

```
interview-master/
├── Backend/                    # Node.js + Express API
│   ├── src/
│   │   ├── controllers/       # Business logic
│   │   │   ├── auth.controller.js
│   │   │   └── interview.controller.js
│   │   ├── models/            # MongoDB schemas
│   │   │   ├── user.model.js
│   │   │   ├── interviewReport.model.js
│   │   │   └── blacklist.model.js
│   │   ├── routes/            # API endpoints
│   │   │   ├── auth.routes.js
│   │   │   └── interview.routes.js
│   │   ├── services/          # External services
│   │   │   └── ai.service.js  # Google Gemini integration
│   │   ├── middlewares/       # Auth, file upload
│   │   │   ├── auth.middleware.js
│   │   │   └── file.middleware.js
│   │   ├── config/            # Database config
│   │   │   └── database.js
│   │   └── app.js             # Express setup
│   ├── server.js              # Entry point
│   └── package.json
│
├── Frontend/                   # React + Vite
│   ├── src/
│   │   ├── features/
│   │   │   ├── auth/          # Authentication UI
│   │   │   │   ├── pages/
│   │   │   │   ├── hooks/
│   │   │   │   ├── services/
│   │   │   │   └── components/
│   │   │   └── interview/     # Interview reports
│   │   │       ├── pages/
│   │   │       ├── hooks/
│   │   │       ├── services/
│   │   │       └── style/
│   │   ├── style/             # Global & component styles
│   │   ├── App.jsx
│   │   ├── app.routes.jsx
│   │   └── main.jsx
│   └── package.json
│
├── README.md                  # Documentation
├── .gitignore
└── LICENSE
```

---

## 📌 API Endpoints

### Authentication

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/auth/register` | Register new user |
| `POST` | `/api/auth/login` | User login |
| `GET` | `/api/auth/get-me` | Get current user |
| `GET` | `/api/auth/logout` | Logout & blacklist token |

### Interview Reports

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/interview/` | Generate new report |
| `GET` | `/api/interview/` | Get all user reports |
| `GET` | `/api/interview/report/:id` | Get specific report |
| `POST` | `/api/interview/resume/pdf/:id` | Generate optimized resume |

### Request/Response Examples

**Generate Interview Report:**
```bash
curl -X POST http://localhost:3000/api/interview/ \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -F "jobDescription=Senior React Engineer..." \
  -F "selfDescription=5 years React experience..." \
  -F "resume=@resume.pdf"

# Response (201 Created)
{
  "message": "Interview report generated successfully.",
  "interviewReport": {
    "matchScore": 85,
    "technicalQuestions": [...],
    "behavioralQuestions": [...],
    "skillGaps": [...],
    "preparationPlan": [...]
  }
}
```

---

## 🎓 Sample Report Structure

```javascript
{
  matchScore: 78,
  title: "Senior Frontend Engineer",
  technicalQuestions: [
    {
      question: "Explain React hooks and their lifecycle",
      intention: "Understanding of React architecture",
      answer: "Hooks are functions that let you use state... (detailed answer)"
    }
  ],
  behavioralQuestions: [
    {
      question: "Tell about a time you handled a difficult deadline",
      intention: "Time management and pressure handling",
      answer: "Using STAR method: Situation, Task, Action, Result..."
    }
  ],
  skillGaps: [
    { skill: "TypeScript", severity: "high" },
    { skill: "Docker", severity: "medium" }
  ],
  preparationPlan: [
    {
      day: 1,
      focus: "React Fundamentals Review",
      tasks: ["Complete React hooks tutorial", "Build 2 practice projects"]
    }
  ]
}
```

---

## 🔒 Security Features

✅ **Password Security**
- Passwords hashed with bcryptjs (10 salt rounds)

✅ **Authentication**
- JWT tokens with 1-day expiration
- Secure storage in localStorage
- Bearer token in Authorization header

✅ **Token Management**
- Automatic token refresh on page load
- Token blacklisting on logout
- Secure cookie options (SameSite, httpOnly compatible)

✅ **File Upload Protection**
- File type validation (PDF only)
- File size limits (5MB max)
- In-memory processing (no disk storage)

✅ **API Protection**
- Protected routes require authentication
- CORS configured for frontend origin
- Input validation on all endpoints

---

## 🎨 UI/UX Highlights

- **Dark Theme**: Easy on the eyes, modern aesthetic
- **Responsive Design**: Works perfectly on mobile, tablet, desktop
- **Real-time Validation**: Instant feedback on forms
- **Error Handling**: Clear, actionable error messages
- **Loading States**: Informative progress indicators
- **Color-Coded Indicators**: Match score, severity levels, status

---

## 📚 Usage Examples

### Example 1: Frontend Engineer Preparing for Google

**Job Description:**
```
Senior Frontend Engineer at Google
5+ years React/TypeScript experience
System design knowledge required
Strong CSS and performance optimization skills
```

**Self Description:**
```
4 years React developer with TypeScript
Built 3 production apps with 10M+ users
Strong HTML/CSS, working on system design
```

**Generated Insights:**
- Match Score: 72/100
- Skill Gap: System Design (High severity)
- 10 technical questions on React, TypeScript, performance
- 6 behavioral questions on leadership and innovation
- 14-day preparation plan

### Example 2: Backend Engineer Switching to DevOps

**Resume:** `resume.pdf` (uploaded)

**Job Description:**
```
DevOps Engineer - Kubernetes & AWS
Docker & Kubernetes expert needed
CI/CD pipeline experience
Cloud infrastructure knowledge
```

**Generated Report:**
- Match Score: 58/100
- High priority gaps: Kubernetes, Terraform, CI/CD
- Relevant technical questions from backend perspective
- Preparation plan focusing on cloud fundamentals

---

## 🚀 Deployment

### Deploy Backend (Heroku/Railway/Vercel)

```bash
# Set environment variables in deployment platform
MONGO_URI=mongodb+srv://user:pass@cluster.mongodb.net/db
JWT_SECRET=your_secret
GOOGLE_GENAI_API_KEY=your_key

# Deploy
git push heroku main
```

### Deploy Frontend (Vercel/Netlify)

```bash
# Update API URL in environment
VITE_API_URL=https://your-backend.herokuapp.com

# Build
npm run build

# Deploy built dist folder
```

---

## 🤝 Contributing

Contributions are welcome! 

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👨‍💻 About the Author

**Sharan Jha** (@sharanshjha)

Built with ❤️ to help people master their interviews and advance their careers.

---

## 🙏 Acknowledgments

- [Google Gemini AI](https://ai.google.dev) for powerful AI capabilities
- [React](https://react.dev) and [Express](https://expressjs.com) communities
- [MongoDB](https://mongodb.com) for flexible database solutions

---

## 📞 Support

Need help? 
- 📧 Email: sharanshjha@github.com
- 🐙 GitHub Issues: [Report a bug](https://github.com/sharanshjha/interview-master/issues)
- 💬 Discussions: [Ask questions](https://github.com/sharanshjha/interview-master/discussions)

---

## 🎯 Roadmap

- [ ] Mobile app version
- [ ] Mock interview video practice
- [ ] Peer interview matching
- [ ] Company-specific interview guides
- [ ] LinkedIn profile integration
- [ ] Resume optimization AI
- [ ] Interview performance analytics

---

<div align="center">

**⭐ If this project helped you, please give it a star!**

Made with 💜 by [@sharanshjha](https://github.com/sharanshjha)

</div>
