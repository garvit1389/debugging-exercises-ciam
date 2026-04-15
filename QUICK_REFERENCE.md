# Quick Reference Card

Print this out! 📋

## 4 Bugs to Find

| # | Domain | File | Bug Type | Symptom |
|---|--------|------|----------|---------|
| 1️⃣ | Frontend | `frontend/src/App.jsx` | Missing dependency | Infinite API calls |
| 2️⃣ | Backend API | `backend/middleware/auth.js` | Random logic | Random 401 errors |
| 3️⃣ | CIAM | `config/auth-config.json` | Wrong path | Redirect error |
| 4️⃣ | DevOps | `backend/package.json` | Typo | Container won't start |

---

## Commands Cheat Sheet

### Docker
```bash
docker-compose up                    # Start all services
docker-compose logs -f backend       # Watch backend logs
docker-compose down                  # Stop all services
docker-compose build                 # Rebuild images
```

### Testing
```bash
curl http://localhost:5000/api/health

# Test auth with token
curl -H "Authorization: Bearer token.123.xyz" \
  http://localhost:5000/api/data
```

### Navigation
- Frontend: http://localhost:3000
- Backend: http://localhost:5000
- API Health: http://localhost:5000/api/health

---

## DevTools Shortcuts (Chrome)

| Shortcut | Action |
|----------|--------|
| F12 | Open DevTools |
| Ctrl+Shift+J | Console |
| Ctrl+Shift+I | Elements |
| Ctrl+Shift+E | Network |
| Ctrl+Shift+N | Private window |

---

## How to Debug Like a Senior

1. **Read the error message first** (seriously!)
2. **Check logs**: `docker logs`, console, Network tab
3. **Isolate**: Which part is broken?
4. **Trace**: Follow the request/response flow
5. **Fix one thing at a time**
6. **Verify**: Test after each fix

---

## Files to Check

### Frontend Issues
- `frontend/src/App.jsx` (main component)
- Browser DevTools (Network & Console tabs)

### Backend Issues
- `backend/index.js` (main server)
- `backend/middleware/auth.js` (auth logic)
- `backend/routes/auth.js` (OAuth flow)
- Docker logs

### Auth Issues
- `config/auth-config.json` (config)
- `backend/routes/auth.js` (routes)

### Build Issues
- `backend/package.json` (scripts)
- `backend/Dockerfile`
- `docker-compose.yml`

---

## Expected After All Fixes

✅ Login button works  
✅ OAuth redirect successful  
✅ Dashboard loads with data  
✅ No console errors  
✅ `docker-compose up` starts cleanly  

---

**Need help?** Check `DEBUGGING_TIPS.md`  
**Want solutions?** Read `SOLUTION.md`  
**Have questions?** Open a GitHub Issue!
