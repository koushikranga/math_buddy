# Math Buddy App Flow — Deploy Guide

## Option A: Deploy to Vercel (Recommended — Fastest)

1. Push this `math-buddy-flow` folder to a GitHub repo
2. Go to [vercel.com](https://vercel.com) → Sign in with GitHub
3. Click **"Add New Project"** → Import your repo
4. Vercel auto-detects Vite. Just click **Deploy**
5. Live in ~60 seconds

**Or deploy via CLI:**
```bash
npm i -g vercel
cd math-buddy-flow
vercel
```

## Option B: Deploy to Netlify

1. Push this `math-buddy-flow` folder to a GitHub repo
2. Go to [app.netlify.com](https://app.netlify.com) → Sign in with GitHub
3. Click **"Add new site"** → **"Import an existing project"**
4. Select your repo. Build settings are auto-detected from `netlify.toml`
5. Click **Deploy site**

**Or deploy via CLI:**
```bash
npm i -g netlify-cli
cd math-buddy-flow
netlify deploy --prod
```

**Or drag-and-drop (no GitHub needed):**
1. Run `npm run build` locally
2. Go to [app.netlify.com/drop](https://app.netlify.com/drop)
3. Drag the `dist` folder onto the page
4. Instantly live

## Local Development

```bash
cd math-buddy-flow
npm install
npm run dev
```
Opens at `http://localhost:5173`

## Project Structure

```
math-buddy-flow/
├── index.html              # Entry HTML
├── package.json            # Dependencies
├── vite.config.js          # Vite config
├── netlify.toml            # Netlify build config
├── vercel.json             # Vercel build config
├── public/
│   └── favicon.svg         # App icon
└── src/
    ├── main.jsx            # React entry point
    └── MathBuddyAppFlow.jsx  # App flow component
```
