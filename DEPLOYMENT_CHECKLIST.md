# Quick Deployment Checklist

## ✅ Pre-Deployment Steps

- [ ] Test application locally (backend + frontend working)
- [ ] Update `frontend/js/app.js` with production backend URL
- [ ] Create `.gitignore` file (already created)
- [ ] Commit all changes to Git

## 🚀 Deployment Steps (Render - Recommended)

### 1. Database Setup
- [ ] Sign up at render.com
- [ ] Create new MySQL database
- [ ] Name: `emergency-support-db`
- [ ] Save connection details
- [ ] Import schema.sql using MySQL client

### 2. Backend Deployment
- [ ] Create new Web Service on Render
- [ ] Connect GitHub repository
- [ ] Build command: `cd backend && npm install`
- [ ] Start command: `cd backend && npm start`
- [ ] Add environment variables (DB credentials)
- [ ] Deploy and copy backend URL

### 3. Frontend Deployment
- [ ] Update `frontend/js/app.js` with backend URL
- [ ] Commit and push changes
- [ ] Create new Static Site on Render
- [ ] Publish directory: `frontend`
- [ ] Deploy

### 4. Testing
- [ ] Visit frontend URL
- [ ] Test blood donation form
- [ ] Test emergency services search
- [ ] Test NGO events display
- [ ] Test event registration
- [ ] Test admin panel

## 🎉 Post-Deployment

- [ ] Share frontend URL
- [ ] Add to portfolio/resume
- [ ] (Optional) Set up custom domain
- [ ] (Optional) Set up monitoring

## 📞 Support

If you encounter issues:
1. Check deployment logs in Render dashboard
2. Verify environment variables
3. Test database connection
4. Check CORS settings

---

**Estimated Time**: 30-45 minutes for first deployment
