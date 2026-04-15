# Debugging Exercises - Solution Guide

> 🎓 **Once you complete this exercise, refer to this file to see the solutions!**

---

## ✅ Solution Checklist & Explanation

### Bug #1: Frontend - Infinite Loop in useEffect
**File**: `frontend/src/App.jsx`  
**Location**: Lines ~11-24

**The Problem:**
```javascript
// ❌ WRONG - No dependency array
useEffect(() => {
  console.log('Checking authentication status...');
  // ... code
}); // Missing []
```

**Why it's a bug:**
- Without a dependency array, `useEffect` runs after **every render**
- When state updates (`setIsLoggedIn`, `setUser`), the component re-renders
- This triggers `useEffect` again, which might update state again
- This creates an **infinite loop**

**The Fix:**
```javascript
// ✅ CORRECT - Add empty dependency array
useEffect(() => {
  console.log('Checking authentication status...');
  // ... code
}, []); // Run only once on mount
```

**What changed:**
- Added `[]` as the dependency array
- Now the effect runs only **once** when the component mounts
- Check for token in localStorage just one time on app load

---

### Bug #2: API - Random Token Rejection
**File**: `backend/middleware/auth.js`  
**Location**: Lines ~18-22

**The Problem:**
```javascript
// ❌ WRONG - Random rejection!
if (Math.random() > 0.7) {
  return res.status(401).json({ error: 'Token validation failed' });
}
```

**Why it's a bug:**
- `Math.random() > 0.7` is **true 30% of the time** (when random value > 0.7)
- This means 30% of valid tokens are **randomly rejected**
- The user logs in successfully but then gets random 401 errors
- This is non-deterministic and breaks user experience

**The Fix:**
```javascript
// ✅ CORRECT - Always validate, never random
// Just trust the token if it has the right format
// (In real app, you'd verify the JWT signature here)

// Token is valid if it has proper format (3 parts separated by dots)
// Don't reject it randomly!
```

**What changed:**
- **Removed** the `Math.random()` check
- Token is now **consistently validated** only on format
- If token passes format validation, it's accepted

**Full corrected code:**
```javascript
function authMiddleware(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'No token provided' });
  }

  const tokenParts = token.split('.');
  if (tokenParts.length !== 3) {
    return res.status(401).json({ error: 'Invalid token format' });
  }

  // ✅ NO RANDOM CHECKS - token is valid!
  
  req.user = {
    id: 'user-123',
    email: 'user@example.com',
    token: token
  };

  next();
}
```

---

### Bug #3: CIAM - Wrong Redirect URI
**File**: `config/auth-config.json`  
**Location**: Line ~16

**The Problem:**
```javascript
// ❌ WRONG - Path mismatch
redirectUri: 'http://localhost:5000/oauth/callback',
```

**But the actual route is:**
```javascript
// In backend/routes/auth.js
app.get('/auth/callback', (req, res) => { ... })
```

**Why it's a bug:**
- OAuth flow: User logs in → Provider redirects to `redirectUri`
- Provider redirects to `http://localhost:5000/oauth/callback`
- But backend only listens on `/auth/callback`
- Provider gets a **404** or the browser gets stuck in a redirect loop
- Error: `redirect_uri_mismatch` or infinite redirect

**The Fix:**
```javascript
// ✅ CORRECT - Match the actual route
redirectUri: 'http://localhost:5000/auth/callback',
```

**What changed:**
- Changed `/oauth/callback` → `/auth/callback`
- Now matches the actual Express route in `backend/routes/auth.js`
- OAuth provider can successfully redirect back after login

---

### Bug #4: DevOps - Typo in package.json
**File**: `backend/package.json`  
**Location**: Line ~7

**The Problem:**
```json
"scripts": {
  "start": "nope index.js",
  ...
}
```

**Why it's a bug:**
- `nope` is not a valid command (typo for `node`)
- When Docker runs `npm start`, it tries to execute `nope index.js`
- Command not found error → container exits immediately
- Docker-compose shows container restart loop

**The Fix:**
```json
"scripts": {
  "start": "node index.js",
  ...
}
```

**What changed:**
- Fixed `nope` → `node`
- Now Docker can start the Node.js app properly
- Container stays running

**How to verify you caught this:**
```bash
# After fix, running should work:
cd backend
npm install
npm start

# Output should be:
# > ✅ Backend API listening on http://localhost:5000
```

---

## 🧪 Testing Your Fixes

Once you've fixed all 4 bugs, run this sequence:

```bash
# 1. Start all services
docker-compose up

# 2. In another terminal, check backend health
curl http://localhost:5000/api/health

# 3. Open http://localhost:3000 in browser
# 4. Click "Login" button
# 5. Should redirect to auth provider and back without errors
# 6. Dashboard should load with data
```

### Expected behavior after all fixes:
✅ No infinite API calls in browser console  
✅ Login flow completes without random 401 errors  
✅ Auth redirect works with correct redirect_uri  
✅ Docker container starts without errors  

---

## 📚 Key Learnings

| Bug | Domain | Lesson |
|-----|--------|--------|
| #1  | React  | Always specify dependency arrays in useEffect |
| #2  | Node.js | Don't use randomness in security checks |
| #3  | OAuth  | Redirect URIs must match exactly |
| #4  | DevOps | Check your npm scripts for typos |

---

## 🎯 What Senior Developers Would Check First

1. **Network Tab** → Spot infinite API calls immediately (Bug #1)
2. **Server Logs** → See random 401 errors in request log (Bug #2)
3. **OAuth Docs** → Verify redirect_uri against spec (Bug #3)
4. **Docker Logs** → Check startup errors (Bug #4): `docker logs <container-id>`

---

Happy debugging! 🐛🔍
