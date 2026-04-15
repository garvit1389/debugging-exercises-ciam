# 🐛 Multi-Domain Debugging Exercise

A real-world debugging challenge that covers **Frontend**, **Backend API**, **CIAM Authentication**, and **DevOps**. Your mission: identify and fix 4 intentional bugs to get the full-stack application running!

## 🎯 The Scenario

You have a user authentication system with the following flow:
1. **User clicks "Login"** on React frontend
2. **Redirected to Identity Provider** (CIAM) for authentication
3. **Callback received and token validated** by the API
4. **Dashboard loads with data** from a protected API endpoint

**Problem**: Something is broken at each layer. Your job is to find and fix it!

---

## 🐛 The Four Bugs (One Per Domain)

### Bug #1: Frontend (React) - Infinite Loop 🔁
**File**: `frontend/src/App.jsx`
- **Issue**: A `useEffect` hook is missing a dependency, causing infinite API calls
- **Symptom**: Browser console shows hundreds of API requests; the app freezes or crashes
- **Difficulty**: ⭐ Easy (check React DevTools or Network tab)

### Bug #2: API Middleware - Random Token Rejection 🚫
**File**: `backend/middleware/auth.js`
- **Issue**: Authentication middleware has a hardcoded logic error that randomly rejects valid tokens
- **Symptom**: Login seems to work, but then you get random 401 errors
- **Difficulty**: ⭐⭐ Medium (requires reading the middleware logic)

### Bug #3: CIAM Configuration - Wrong Redirect URI 🔗
**File**: `config/auth-config.json`
- **Issue**: The `redirect_uri` is misconfigured and doesn't match the backend's callback handler
- **Symptom**: After login, you get `redirect_uri_mismatch` error or infinite redirect loop
- **Difficulty**: ⭐⭐ Medium (requires understanding OAuth 2.0 flow)

### Bug #4: DevOps - Build Script Typo 🐳
**File**: `backend/package.json`
- **Issue**: A typo in the build script prevents Docker from starting the application
- **Symptom**: `docker-compose up` fails or the container exits immediately
- **Difficulty**: ⭐ Easy (grep for common typos)

---

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ and npm
- Docker & Docker Compose
- Git

### Setup & Run

```bash
# Clone the repo
git clone <your-repo-url>
cd debugging-exercises

# Install dependencies
cd frontend && npm install
cd ../backend && npm install
cd ..

# Start all services
docker-compose up

# In another terminal, you can run the app
cd frontend
npm start
```

Expected behavior once **ALL bugs are fixed**:
- Frontend loads on http://localhost:3000
- "Login" button redirects to http://localhost:8080/auth/login
- After successful auth, you're redirected back to http://localhost:3000/callback
- Dashboard displays with data from the protected API endpoint

---

## 🔍 Debugging Tips by Domain

### Frontend Debugging
- Open **Chrome DevTools** → **Network tab** to see API calls
- Check **React DevTools** for component state and hooks
- Look for `useEffect` hooks and their dependency arrays

### API Debugging
- Run `docker logs backend` to see server logs
- Add `console.log()` statements in middleware to trace request flow
- Check HTTP status codes in responses (401 = authentication error)

### CIAM Debugging
- Verify the `redirect_uri` in config matches your backend's callback route
- Check browser redirects in Network tab
- Look for error messages in URL parameters (e.g., `?error=redirect_uri_mismatch`)

### DevOps Debugging
- Run `docker-compose logs backend` to see container startup errors
- Check `package.json` build/start scripts for typos
- Verify Dockerfile ports are correct

---

## 📝 Solution Checklist

- [ ] Bug #1 (Frontend): Fixed `useEffect` dependency array
- [ ] Bug #2 (API): Fixed authentication middleware logic
- [ ] Bug #3 (CIAM): Fixed `redirect_uri` configuration
- [ ] Bug #4 (DevOps): Fixed package.json build script

Once all are fixed, the app should:
✅ Start without container errors
✅ Load the login page
✅ Complete the OAuth flow without redirect errors
✅ Display the dashboard with API data

---

## 🎓 Learning Objectives

After completing this exercise, you'll understand:
- ✅ React hooks and dependency management
- ✅ Express middleware and authentication patterns
- ✅ OAuth 2.0 redirect URI validation
- ✅ Docker troubleshooting and container logs

---

## 💡 Hints (Only if Stuck!)

<details>
<summary>Hint #1: Frontend</summary>
Look at `src/App.jsx` and the `useEffect` that calls the API. What should be in the dependency array?
</details>

<details>
<summary>Hint #2: API</summary>
Look at `backend/middleware/auth.js`. The code says "if random..." which should probably be something else.
</details>

<details>
<summary>Hint #3: CIAM</summary>
Check `config/auth-config.json` and compare the `redirect_uri` with the actual route in `backend/routes/auth.js`.
</details>

<details>
<summary>Hint #4: DevOps</summary>
Check `backend/package.json` for the "start" or "dev" script. Do you see any typos?
</details>

---

## 📚 Resources

- [React useEffect Documentation](https://react.dev/reference/react/useEffect)
- [Express Middleware Guide](https://expressjs.com/en/guide/using-middleware.html)
- [OAuth 2.0 RFC 6749](https://tools.ietf.org/html/rfc6749#section-3.1.2.1)
- [Docker Documentation](https://docs.docker.com/)

---

## 📧 Feedback

Had trouble? Found an issue? Open a GitHub Issue or create a Pull Request!

Good luck! 🍀
