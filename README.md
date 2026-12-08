# DSA Hub — Master Data Structures & Algorithms, One Pattern at a Time

A full-stack, production-ready Data Structures and Algorithms learning and coding practice platform inspired by the pedagogical strengths of NeetCode and LeetCode, featuring a unique roadmap-first architecture, 35 algorithmic patterns across 4 structured levels, 100+ real practice challenges, multi-language execution (Python, Java, C++, JavaScript), a 3-tier progressive AI tutor, and comprehensive administrative controls.

---

## 🌟 Key Features

### 1. 35 Pattern-Wise Roadmap (4 Structured Levels)
- **Level 1: Fundamentals** (Time/Space Complexity, Arrays, Strings, Basic Math, Basic Recursion)
- **Level 2: Core Patterns** (Two Pointers, Sliding Window, Binary Search, Prefix Sum, Hashing, Fast & Slow Pointers, Kadane's Algorithm)
- **Level 3: Advanced Patterns** (Monotonic Stack, Queues, Trees, BSTs, Heaps, Greedy Algorithms, Intervals, Bit Manipulation)
- **Level 4: Advanced DS & Algorithms** (Graphs, BFS/DFS, Topological Sort, Union Find, 1D DP, 2D DP, Trie, Segment Trees)
- Deep-dive guides for every pattern: *When to use*, *How to identify*, *Common mistakes*, *Complexity analysis*, *Pseudocode*, and *Python/Java templates*.

### 2. Problem Practice System & Online Monaco IDE
- **100 Curated Challenges**: Authentic algorithmic problems with input/output examples, constraints, hints, and editorials.
- **Monaco Code Editor**: Professional VS Code experience in the browser with auto-closing brackets, syntax highlighting, and formatting.
- **Multi-Language Support**: Seamlessly execute code in **Python 3**, **Java**, **C++**, and **JavaScript**.
- **Judge0 Engine + Simulation Fallback**: Sub-second execution against sample and hidden test cases, returning runtime, memory usage, stdout, and error traces.
- **Bookmarks & Notes**: Save tricky questions and maintain personal observations and edge-case notes directly inside the problem view.

### 3. AI Learning Assistant (DSA Tutor)
- **3-Tier Progressive Hints**:
  - *Tier 1: Conceptual Direction* (Nudges in the right direction without giving away the approach)
  - *Tier 2: Approach & Pattern* (Reveals the algorithmic technique and state invariants)
  - *Tier 3: Detailed Pseudocode* (Step-by-step logic without spoiling complete code)
- **Code Review**: Analyzes student code for logical bugs, unhandled edge cases, and time/space complexity bottlenecks.

### 4. Student Dashboard & Gamification
- **Personalized Analytics**: Total solved, difficulty breakdown (Easy / Medium / Hard) via Recharts.
- **GitHub-Style Contribution Calendar**: Visualizes practice frequency over 16+ weeks.
- **Consistency Streaks & Daily Goals**: Set daily problem targets (2, 3, or 5 problems) with motivational messages.
- **Leaderboards & Badges**: Weekly, monthly, and all-time rankings, plus 15 unlockable achievement badges.

### 5. Placements & Study Plans
- **Targeted Company Sets**: Google, Amazon, Microsoft, Adobe, Flipkart, TCS, Infosys, Wipro, Accenture, Zoho.
- **Curated Study Plans**: 30-Day, 60-Day, 90-Day, 120-Day placement preparations, and beginner-to-advanced tracks.

### 6. Full Administrative Console
- Manage and create practice problems with custom starter code and test cases.
- Monitor registered students, manage roles (`user` vs `admin`).
- Review roadmap patterns and monitor community discussion boards.

---

## 🛠 Tech Stack

| Layer | Technologies |
|---|---|
| **Frontend** | React 18, Vite, Tailwind CSS, Monaco Editor (`@monaco-editor/react`), Lucide React, Recharts, Axios, React Router v6 |
| **Backend** | Node.js, Express.js (ES Modules), Mongoose, JSON Web Tokens (JWT), Bcrypt.js, Express Validator, Express Rate Limit |
| **Database** | MongoDB |
| **Code Execution** | Judge0 RapidAPI Integration + Built-in Local Simulation Fallback Engine |
| **AI Integration** | Google Gemini API + 3-tier progressive hint generator |

---

## 🚀 Getting Started

### 1. Prerequisites
- **Node.js** (v18.0 or newer)
- **MongoDB** (Local instance or MongoDB Atlas connection string)

### 2. Environment Configuration

#### Backend (`server/.env`):
Create a file at `server/.env` with the following variables:
```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://localhost:27017/dsa-hub
JWT_SECRET=dsa_hub_jwt_super_secret_key_production_ready_2025
JWT_EXPIRE=7d

# Code Execution (Optional - fallback simulation operates automatically)
RAPIDAPI_KEY=your_rapidapi_judge0_key
RAPIDAPI_HOST=judge0-ce.p.rapidapi.com

# AI Assistant (Optional - built-in progressive hints operate automatically)
GEMINI_API_KEY=your_google_gemini_api_key

# Email Verification & Reset (Optional)
EMAIL_SERVICE=gmail
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
```

#### Frontend (`client/.env`):
```env
VITE_API_URL=http://localhost:5000/api
```

---

### 3. Database Seeding (35 Patterns + 100 Problems)

To initialize the database with all 35 roadmap patterns, 100 complete practice problems, 5 study plans, and 15 achievement badges:

```bash
cd server
npm install
npm run seed
```

> **Default Administrator Credentials:**
> - **Email**: `admin@dsahub.com`
> - **Password**: `admin123`

---

### 4. Running the Application

#### Start Backend Server:
```bash
cd server
npm run dev
# Server runs at http://localhost:5000
```

#### Start Frontend Client:
```bash
cd client
npm run dev
# Client runs at http://localhost:5173
```

---

## 📁 Project Architecture

```
dsa-hub/
├── client/                     # React + Vite Frontend
│   ├── public/
│   ├── src/
│   │   ├── components/         # Reusable UI, layout, editor, dashboard components
│   │   │   ├── common/         # Modals, Spinners, Badges, Pagination, RouteGuards
│   │   │   ├── dashboard/      # Recharts widgets, StatsCards, Contribution calendar
│   │   │   ├── editor/         # Monaco Editor, TestCasePanel, SubmissionResult, AITutor
│   │   │   ├── layout/         # Navbar, Footer, MainLayout
│   │   │   └── problems/       # ProblemTable, DifficultyBadges, Filter bars
│   │   ├── contexts/           # AuthContext (JWT) and ThemeContext (Dark/Light)
│   │   ├── pages/              # Landing, Dashboard, Problems, ProblemDetail, Roadmap,
│   │   │   │                   # StudyPlans, CompanyPrep, Leaderboard, Profile, Admin...
│   │   │   └── admin/          # Admin Dashboard, ManageProblems, ManageUsers, etc.
│   │   ├── services/           # Axios API client covering all 15 backend domains
│   │   ├── utils/              # Color helpers, Big-O formatting, date utilities
│   │   ├── App.jsx             # React Router v6 complete navigation tree
│   │   ├── main.jsx            # React root mounting
│   │   └── index.css           # Tailwind custom styling & scrollbars
│   ├── tailwind.config.js
│   └── vite.config.js
│
└── server/                     # Express.js REST API Backend
    ├── config/                 # MongoDB database connection
    ├── controllers/            # 15 domain controllers (Auth, Problems, Patterns, Judge0...)
    ├── middleware/             # JWT auth guards, rate limiters, input validation
    ├── models/                 # 11 Mongoose schemas (User, Problem, Pattern, Submission...)
    ├── routes/                 # Express API routes
    ├── seed/                   # 35 pattern seeder, 100 coding problems (Parts 1 & 2)
    ├── utils/                  # Judge0 execution runner, AI tutor helper, Nodemailer
    └── server.js               # Application entry point
```

---

## 🔒 Security & Best Practices
- **Password Security**: Passwords hashed with `bcryptjs` with salt rounds.
- **Authentication**: Stateless JSON Web Tokens (JWT) verified via Express middleware.
- **API Protection**: Rate limiting with `express-rate-limit` prevents brute-force login and spam submissions.
- **Code Execution**: Secrets never exposed to client. Sandboxed API calls with input sanitization.
