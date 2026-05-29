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


