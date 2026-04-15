# 📦 Debugging Exercise Repository - Complete Setup Guide

## What's Inside

This repository contains a complete **multi-domain debugging exercise** with 4 intentional bugs across Frontend, Backend API, CIAM Authentication, and DevOps.

### 🗂️ Project Structure

```
debugging-exercises/
├── README.md                    # Main instructions & bug descriptions
├── SOLUTION.md                  # Full solutions (read after debugging!)
├── DEBUGGING_TIPS.md            # Advanced debugging techniques
├── QUICK_REFERENCE.md           # Cheat sheet for quick lookup
├── CONTRIBUTING.md              # How to contribute
├── LICENSE                      # MIT License
├── docker-compose.yml           # Multi-container setup
├── setup.sh                      # Linux/Mac setup script
├── setup.bat                     # Windows setup script
│
├── backend/                     # Express.js API Server
│   ├── index.js                # Main server
│   ├── package.json            # ❌ BUG #4: Typo in start script
│   ├── Dockerfile              # Container config
│   ├── .env                     # Environment variables
│   ├── middleware/
│   │   ├── auth.js            # ❌ BUG #2: Random token rejection
│   │   └── cors.js            # CORS configuration
│   └── routes/
│       ├── auth.js            # OAuth flow
│       └── data.js            # Protected API endpoints
│
├── frontend/                    # React Application
│   ├── package.json
│   ├── Dockerfile
│   ├── .env.example
│   ├── public/
│   │   └── index.html
│   └── src/
│       ├── App.jsx            # ❌ BUG #1: Missing useEffect dependency
│       ├── App.css
│       ├── index.js
│       └── index.css
│
└── config/
    └── auth-config.json       # ❌ BUG #3: Wrong redirect_uri
```

---

## 🚀 Quick Start

### Option A: Using Setup Script (Recommended)

**Linux/Mac:**
```bash
chmod +x setup.sh
./setup.sh
```

**Windows:**
```cmd
setup.bat
```

### Option B: Manual Setup

```bash
# Clone the repo (if not already cloned)
git clone <your-repo-url>
cd debugging-exercises

# Build Docker images
docker-compose build

# Start all services
docker-compose up

# In a new terminal, test the backend
curl http://localhost:5000/api/health
```

---

## 🐛 The 4 Bugs Explained

### Bug #1: React Infinite Loop ⚡
- **File**: `frontend/src/App.jsx`
- **Issue**: Missing dependency array in useEffect
- **Symptom**: Hundreds of API requests in Network tab; app freezes
- **Difficulty**: ⭐ Easy

### Bug #2: Random Token Rejection 🎲
- **File**: `backend/middleware/auth.js`
- **Issue**: `Math.random()` check that rejects 30% of valid tokens
- **Symptom**: Login works, but random 401 errors
- **Difficulty**: ⭐⭐ Medium

### Bug #3: OAuth Redirect Mismatch 🔗
- **File**: `config/auth-config.json`
- **Issue**: `redirect_uri` path doesn't match actual backend route
- **Symptom**: Redirect error or infinite loop after login
- **Difficulty**: ⭐⭐ Medium

### Bug #4: Build Script Typo 🐳
- **File**: `backend/package.json`
- **Issue**: `"start": "nope index.js"` (should be `"node"`)
- **Symptom**: `docker-compose up` fails; container exits
- **Difficulty**: ⭐ Easy

---

## 🎯 How Users Should Use This

1. **Fork** the repository on GitHub
2. **Clone** their fork to their local machine
3. **Run** `docker-compose up` and watch it fail (4 bugs!)
4. **Debug** using the README.md hints and DEBUGGING_TIPS.md
5. **Fix** bugs one at a time
6. **Verify** by running `docker-compose up` successfully
7. **Check** solutions against SOLUTION.md (optional)

---

## ✅ What Success Looks Like

After fixing all 4 bugs:

```bash
$ docker-compose up

backend_1   | ✅ Backend API listening on http://localhost:5000
frontend_1  | Compiled successfully!

# In browser:
http://localhost:3000  # Frontend loads
Click "Login"          # OAuth flow works
Dashboard appears      # Data loads from API
```

---

## 📚 Key Files for Users to Review

| File | Purpose |
|------|---------|
| `README.md` | **START HERE** - Bug descriptions & hints |
| `DEBUGGING_TIPS.md` | Techniques for finding each bug |
| `QUICK_REFERENCE.md` | Cheat sheet & commands |
| `SOLUTION.md` | Full solutions (after trying!) |

---

## 🔧 Technology Stack

- **Frontend**: React 18 with CSS
- **Backend**: Express.js 4.18
- **Container**: Docker & Docker Compose
- **Runtime**: Node.js 18
- **Auth**: OAuth 2.0 flow (simulated)

---

## 📊 Expected Debugging Time

| Level | Time |
|-------|------|
| Beginner | 30-45 minutes |
| Intermediate | 20-30 minutes |
| Advanced | 10-15 minutes |

---

## 🎓 Learning Outcomes

After completing this exercise, developers understand:

✅ React hooks and dependency management  
✅ Express middleware and request handling  
✅ OAuth 2.0 redirect URI validation  
✅ Docker troubleshooting and logs  
✅ How to debug across multiple services  
✅ Network debugging in Chrome DevTools  

---

## 💡 Pro Tips for Instructors

### Using in Interviews
- Given to candidates as a take-home exercise (2-3 hours)
- Watch their problem-solving approach
- Look for: logs first, systematic testing, knowledge of tools

### Using in Teaching
- Great for teaching full-stack debugging
- Can add more bugs as challenges progress
- Real-world scenarios (infinite loops, random failures, config mismatches)

### Customization Ideas
- Add a database layer (PostgreSQL) with bugs
- Add CI/CD pipeline with bugs (GitHub Actions)
- Add more complex OAuth scenarios
- Add performance/memory leak bugs

---

## 🤝 Contributing

Found issues? Have improvements? See `CONTRIBUTING.md` for how to contribute.

---

## 📞 Support

- 📖 Read the documentation files
- 🔍 Check `DEBUGGING_TIPS.md` for advanced techniques
- 💬 Open a GitHub Issue for questions
- 🐛 Report bugs in the exercise itself

---

## 📄 License

MIT License - See LICENSE file

---

## 🎉 Ready to Debug?

```bash
# Get started!
docker-compose up

# Then visit: http://localhost:3000
```

**Good luck! May your bugs be quick to find and easy to fix!** 🐛✨
