# 🚀 GitHub Pages Deployment Guide

## 📋 Complete Step-by-Step Instructions

### **Step 1: Install gh-pages Package**

Open your terminal in the project directory and run:

```bash
npm install --save-dev gh-pages
```

This installs the `gh-pages` package that handles the deployment to GitHub Pages.

---

### **Step 2: Verify package.json Configuration**

Your `package.json` should now have these key sections:

```json
{
  "name": "modern-todo-app",
  "version": "1.0.0",
  "homepage": "https://samuel-badmew.github.io/To-Do-App",
  "scripts": {
    "start": "react-scripts start",
    "build": "react-scripts build",
    "predeploy": "npm run build",
    "deploy": "gh-pages -d build"
  },
  "devDependencies": {
    "gh-pages": "^6.1.0"
  }
}
```

**✅ Already configured for you!**

---

### **Step 3: Commit All Changes**

Before deploying, make sure all your code is committed to Git:

```bash
git add .
git commit -m "Configure GitHub Pages deployment"
git push origin main
```

> **Note:** Replace `main` with `master` if that's your default branch name.

---

### **Step 4: Deploy to GitHub Pages**

Run the deploy command:

```bash
npm run deploy
```

**What happens:**
1. `predeploy` script runs `npm run build` automatically
2. Creates an optimized production build in the `build` folder
3. `deploy` script pushes the build folder to the `gh-pages` branch
4. GitHub Pages serves your app from that branch

**Expected Output:**
```
> modern-todo-app@1.0.0 predeploy
> npm run build

Creating an optimized production build...
Compiled successfully!

> modern-todo-app@1.0.0 deploy
> gh-pages -d build

Published
```

---

### **Step 5: Enable GitHub Pages (First Time Only)**

1. Go to your GitHub repository: `https://github.com/samuel-badmew/To-Do-App`
2. Click **Settings** tab
3. Scroll down to **Pages** section (left sidebar)
4. Under **Source**, select:
   - Branch: `gh-pages`
   - Folder: `/ (root)`
5. Click **Save**
6. Wait 1-2 minutes for deployment

---

### **Step 6: Access Your Live App**

Your app will be live at:

🌐 **https://samuel-badmew.github.io/To-Do-App/**

---

## 🔄 Re-deploying After Changes

Whenever you make changes and want to update the live site:

```bash
# 1. Make your changes
# 2. Test locally
npm start

# 3. Commit your changes
git add .
git commit -m "Your change description"
git push origin main

# 4. Deploy to GitHub Pages
npm run deploy
```

The deploy command will:
- Build the latest version
- Push to gh-pages branch
- Update the live site automatically

---

## ⚠️ Common Mistakes to Avoid

### **1. Wrong Homepage URL**
❌ **Wrong:**
```json
"homepage": "https://github.com/samuel-badmew/To-Do-App"
```

✅ **Correct:**
```json
"homepage": "https://samuel-badmew.github.io/To-Do-App"
```

**Note:** Must use `.github.io`, not `github.com`

---

### **2. Case Sensitivity Issues**
⚠️ GitHub Pages URLs are **case-sensitive**

Your repository is named: `To-Do-App`
So the URL must match exactly: `https://samuel-badmew.github.io/To-Do-App`

❌ Don't use: `/to-do-app` or `/TODO-APP`

---

### **3. Forgetting to Run Build**
❌ **Wrong:** Manually pushing files without building
✅ **Correct:** Always use `npm run deploy` which builds automatically

---

### **4. Using React Router Without Basename**

If you add React Router later, you must configure the basename:

```javascript
import { BrowserRouter } from 'react-router-dom';

function App() {
  return (
    <BrowserRouter basename="/To-Do-App">
      {/* Your routes */}
    </BrowserRouter>
  );
}
```

**Current app doesn't use routing, so this isn't needed yet.**

---

### **5. Not Waiting for Deployment**
After running `npm run deploy`, wait 1-2 minutes before checking the live site. GitHub Pages needs time to process the deployment.

---

### **6. Wrong Branch Selected**
Make sure GitHub Pages is set to serve from the `gh-pages` branch, not `main` or `master`.

---

### **7. 404 Error After Refresh**
If you get a 404 when refreshing on a deployed page with React Router, add a `404.html` that redirects to `index.html`. (Not needed for this app currently)

---

## 🛠️ Troubleshooting

### **Problem: Blank White Screen**

**Solution 1:** Check the homepage URL
```json
"homepage": "https://samuel-badmew.github.io/To-Do-App"
```

**Solution 2:** Check browser console for errors
- Open DevTools (F12)
- Look for 404 errors on CSS/JS files
- Usually means homepage URL is wrong

**Solution 3:** Clear build and redeploy
```bash
rm -rf build
npm run deploy
```

---

### **Problem: "Failed to get remote.origin.url"**

**Solution:** Make sure you have a Git remote configured:
```bash
git remote -v
```

If empty, add remote:
```bash
git remote add origin https://github.com/samuel-badmew/To-Do-App.git
```

---

### **Problem: CSS Not Loading**

**Cause:** Incorrect paths in build

**Solution:** The `homepage` field fixes this automatically. Make sure it's set correctly in `package.json`.

---

### **Problem: "gh-pages not found"**

**Solution:** Install gh-pages:
```bash
npm install --save-dev gh-pages
```

---

## 📝 Quick Reference Commands

```bash
# Install dependencies
npm install

# Install gh-pages (if not installed)
npm install --save-dev gh-pages

# Run locally
npm start

# Build for production
npm run build

# Deploy to GitHub Pages
npm run deploy

# Check git remote
git remote -v

# View all branches
git branch -a
```

---

## ✅ Verification Checklist

Before deploying, verify:

- [ ] `package.json` has correct `homepage` URL
- [ ] `gh-pages` is in `devDependencies`
- [ ] `predeploy` and `deploy` scripts are configured
- [ ] All changes are committed to Git
- [ ] Local build works: `npm run build`
- [ ] Git remote is configured: `git remote -v`

After deploying:

- [ ] `gh-pages` branch exists in repository
- [ ] GitHub Pages settings show `gh-pages` branch
- [ ] Live URL loads without errors
- [ ] All features work (add tasks, delete, filter, theme toggle)
- [ ] Styles are applied correctly
- [ ] No console errors in browser DevTools

---

## 🎯 Why React Wasn't Working

**The Problem:**
When you deploy a React app built with Create React App to GitHub Pages without proper configuration:

1. **Wrong Asset Paths:** 
   - React bundles JavaScript/CSS with paths like `/static/js/main.js`
   - GitHub Pages serves from `/To-Do-App/`, not root `/`
   - Browser can't find files at wrong paths → blank screen

2. **Missing Build Step:**
   - Uploading source files instead of built files
   - React needs to be compiled to regular JavaScript
   - GitHub Pages can't run the React dev server

3. **No homepage Field:**
   - Create React App assumes app runs at root domain
   - GitHub Pages subdirectory requires different paths
   - The `homepage` field tells CRA the correct base URL

**The Solution:**
✅ `homepage` field → Correct asset paths
✅ `npm run build` → Compiled production files
✅ `gh-pages` package → Automated deployment to correct branch

---

## 📚 Additional Resources

- [Create React App - Deployment](https://create-react-app.dev/docs/deployment/#github-pages)
- [GitHub Pages Documentation](https://docs.github.com/en/pages)
- [gh-pages Package](https://www.npmjs.com/package/gh-pages)

---

## 🎉 Success!

Once deployed, your React To-Do app will be fully functional at:

**https://samuel-badmew.github.io/To-Do-App/**

All React features will work:
- ✅ Adding tasks
- ✅ Marking complete
- ✅ Deleting tasks
- ✅ Filtering
- ✅ Dark/Light theme
- ✅ Drag and drop
- ✅ Priority tags
- ✅ Local storage persistence

---

**Questions?** Check the troubleshooting section or run `npm run deploy` again!
