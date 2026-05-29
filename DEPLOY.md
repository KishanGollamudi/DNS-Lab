# Deployment Guide for GitHub Pages

## Build the Project

```bash
npm run build
```

This creates a `dist/` folder with all production files.

## Deploy to GitHub Pages (username.github.io)

### Option 1: Manual Deploy (Simple)

1. **Build the project:**
   ```bash
   npm run build
   ```

2. **Navigate to your GitHub Pages repo:**
   ```bash
   cd /path/to/KishanGollamudi.github.io
   ```

3. **Copy all files from `dist/` to the root of your repo:**
   ```bash
   cp -r dist/* .
   ```

4. **Commit and push:**
   ```bash
   git add .
   git commit -m "Deploy portfolio"
   git push origin main
   ```

5. **Wait 1-2 minutes** — GitHub Pages will automatically deploy.

6. **Visit:** `https://kishangollamudi.github.io`

### Option 2: Automated Deploy Script

Create a `deploy.sh` file in your project root:

```bash
#!/bin/bash
set -e

echo "Building project..."
npm run build

echo "Deploying to GitHub Pages..."
cd dist

git init
git add -A
git commit -m "Deploy $(date)"
git branch -M main
git remote add origin https://github.com/KishanGollamudi/KishanGollamudi.github.io.git
git push -f origin main

cd ..
echo "Deployed successfully!"
```

Make it executable and run:
```bash
chmod +x deploy.sh
./deploy.sh
```

## Why the Blank Page Happened

1. **Double-clicking `dist/index.html`** opens it as `file:///...` — browsers block JavaScript modules from `file://` URLs for security
2. **GitHub Pages with wrong base path** — if `vite.config.ts` had `base: '/some-path/'` but you deployed to root, all asset paths break

## Verification

After deploying, check:
- ✅ `https://kishangollamudi.github.io` loads the site
- ✅ Browser console (F12) shows no 404 errors
- ✅ All CSS/JS files load correctly

## Testing Locally Before Deploy

Instead of double-clicking `index.html`, use:

```bash
npm run preview
```

This serves the production build at `http://localhost:4173` — exactly how it will work on GitHub Pages.

## Troubleshooting

**Still blank after deploy?**
1. Check GitHub repo settings → Pages → Source is set to "Deploy from branch: main"
2. Clear browser cache (Ctrl+Shift+R / Cmd+Shift+R)
3. Check browser console for errors
4. Verify `index.html`, `assets/` folder exist in your repo root

**Assets not loading?**
- Make sure `vite.config.ts` has `base: '/'` (for root domain)
- If deploying to a subdirectory like `username.github.io/portfolio`, use `base: '/portfolio/'`
