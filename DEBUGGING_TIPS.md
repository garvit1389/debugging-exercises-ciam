# Advanced Debugging Tips

> 💡 **Use these techniques like a senior developer**

## 🔍 Bug #1: Finding the Infinite Loop (Frontend)

### Technique 1: Chrome DevTools Network Tab
```
1. Open Chrome DevTools (F12) → Network tab
2. Filter by "xhr" (XmlHttpRequest)
3. Refresh the page
4. If you see hundreds of identical requests stacking up → Infinite loop!
5. Click one request → check the URL and headers
6. Look at the "Waterfall" timing - they should be sequential, not simultaneous
```

### Technique 2: React Developer Tools
```
1. Install React DevTools browser extension
2. Open DevTools → "Components" tab
3. Find the component with the bug (usually App)
4. Look for state changes in the "Hooks" panel
5. If state is changing every render → likely a missing dependency
```

### Technique 3: Add Strategic Logging
```javascript
// Add this to your useEffect
useEffect(() => {
  console.count('useEffect called');  // Shows how many times it runs
  console.trace('useEffect stack trace');  // Shows where it's called from
}, []); // Fix: Add dependency array
```

---

## 🔍 Bug #2: Finding Random Auth Failures (Backend)

### Technique 1: Analyze Request logs
```bash
# Run in one terminal:
docker-compose up

# Run in another terminal:
for i in {1..10}; do
  curl -H "Authorization: Bearer token.123.xyz" http://localhost:5000/api/data
  echo ""
done

# Some will succeed (200), some will fail (401)
# If it's inconsistent with the SAME token → Bug in middleware!
```

### Technique 2: Add Debug Logging
```javascript
// In middleware/auth.js, before the random check:
console.log('Token received:', token);
console.log('Random value:', Math.random());  // ❌ This is the smoking gun!
console.log('Will reject?:', Math.random() > 0.7);
```

### Technique 3: Load Test to Expose the Pattern
```bash
# If 30% of requests fail, it should be consistent
# The randomness is the giveaway!
```

---

## 🔍 Bug #3: Finding Redirect URI Mismatch (OAuth)

### Technique 1: Check Browser Redirect Chain
```
1. Open DevTools → Network tab
2. Click "Preserve log" checkbox
3. Click Login button
4. Track the redirects:
   - localhost:3000 → localhost:5000/auth/login
   - localhost:5000/auth/login → localhost:8080/auth/authorize
   - localhost:8080/... → ??? (should go back to localhost:5000/???)
5. If it doesn't come back or loops → redirect_uri mismatch!
```

### Technique 2: Read the Error URL
```
When there's a mismatch, the provider might show:
- URL: http://...?error=redirect_uri_mismatch
- This is a HINT! The config doesn't match the actual route.
```

### Technique 3: Compare Config vs Route
```bash
# Check config
cat config/auth-config.json | grep redirect_uri
# Output: "redirectUri: "http://localhost:5000/oauth/callback"

# Check actual route
grep -n "app.get" backend/routes/auth.js
# Output: app.get('/auth/callback', ...)

# ❌ MISMATCH: /oauth/callback vs /auth/callback
```

---

## 🔍 Bug #4: Finding the Build Script Typo (Docker)

### Technique 1: Read Docker Build Output
```bash
docker-compose build backend

# Look for:
# Error: "nope: command not found"
# This tells you immediately which command failed
```

### Technique 2: Check Container Logs
```bash
# After container fails to start:
docker-compose logs backend

# Output will show:
# npm ERR! code ENOENT
# npm ERR! syscall spawn
# npm ERR! spawn nope ENOENT

# ❌ "nope" is not recognized
```

### Technique 3: Examine the Scripts
```bash
# Check exactly what's in package.json
grep -A5 '"scripts"' backend/package.json

# Look for typos like:
# - "nope" instead of "node"
# - "npm staart" instead of "npm start"
# - "npm dev" instead of "npm run dev"
```

### Technique 4: Test Scripts Locally First
```bash
cd backend
npm install
npm start

# If it fails → check your scripts first
# If it works locally → Docker issue (maybe volume mounts)
```

---

## 🛠️ General Debugging Workflow

### Step 1: Isolate the Problem
```
Q: Where is the user experiencing the issue?
- A: At login → API issue (Bug #2 or #3)
- A: Infinite loading → Frontend issue (Bug #1)
- A: Container won't start → DevOps issue (Bug #4)
```

### Step 2: Check Logs
```
1. Browser console (F12 → Console)
2. Network tab (F12 → Network)
3. Docker logs: docker-compose logs -f <service>
4. Application logs: tail -f logs/*
```

### Step 3: Add Instrumentation
```javascript
// Use strategic console.log, console.error, console.table
// Add timestamps
console.log(`[${new Date().toISOString()}] Event: ${event}`);
```

### Step 4: Reproduce Deterministically
```
Try to make the bug happen the same way every time
- If it's sometimes → likely randomness in code
- If it's always → likely configuration issue
```

### Step 5: Check Dependencies & Versions
```bash
# Different versions can behave differently
npm list
docker version
node --version
```

---

## 🎯 Senior Developer Checklist

- [ ] Check the happy path first (no errors, just wrong output)
- [ ] Look for off-by-one errors (starting at 0 vs 1)
- [ ] Check for typos and case sensitivity
- [ ] Verify configuration matches implementation
- [ ] Look for randomness/timing issues
- [ ] Check dependency versions
- [ ] Review error messages, don't ignore them
- [ ] Use your IDE's debugger, not just console.log
- [ ] Check git diff to see what changed recently
- [ ] Read the full error stack, not just the first line

---

## 🔧 Tools That Help

| Tool | Usage | Finds |
|------|-------|-------|
| Chrome DevTools | F12 → Network/Console | Frontend bugs, API issues |
| React DevTools | Browser extension | State/hook issues |
| Postman/Insomnia | API testing | Backend issues |
| `curl` | Command line | API debugging |
| Docker logs | docker logs -f | Container startup issues |
| git log | git log -p | What changed |
| grep/ack | Code searching | Typos, config mismatches |
| IDE Debugger | Set breakpoints | Execution flow |

---

## 📚 Real-World Example: A Prod Bug Story

**Incident**: API returning 401 errors randomly for 2% of users

**Investigation**:
1. ❌ First thought: "It's a server issue, restart it"
2. ✅ Actually: Load tested with 1000 requests
3. ✅ Found: 30% failure rate on fresh account (not 2%)
4. ✅ Root cause: Random Math.random() check in auth middleware
5. ✅ Fix: Remove randomness, make it deterministic
6. ✅ Result: 0% failure rate

**Lesson**: Randomness in security code is almost always a bug!

---

Happy debugging! 🐛
