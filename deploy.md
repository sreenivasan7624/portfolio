# Deployment Instructions

Your professional portfolio is ready! Follow these simple steps to deploy it online for lifetime access for free using either Vercel or Netlify.

## Option 1: Deploy with Vercel (Recommended)
Vercel is the creator of Next.js but fully supports Vite and React. It offers incredibly fast global deployments.

1. Create a GitHub account if you don't have one.
2. Push your code to a new GitHub repository:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/yourusername/reponame.git
   git push -u origin main
   ```
3. Go to [Vercel.com](https://vercel.com/) and sign up with your GitHub account.
4. Click **"Add New Project"**.
5. Import your portfolio repository from GitHub.
6. Vercel will auto-detect that it is a **Vite** project.
7. Leave all build settings as default and click **Deploy**.
8. Within a minute, you'll receive a live URL! You can also custom configure your own domain in project settings.

## Option 2: Deploy with Netlify
Netlify is another excellent free platform for hosting React applications.

1. Ensure your code is pushed to GitHub as detailed above.
2. Sign up at [Netlify.com](https://www.netlify.com/) using your GitHub account.
3. Click **"Add new site"** > **"Import an existing project"**.
4. Select GitHub and authorize Netlify.
5. Choose your portfolio repository.
6. Build configurations should auto-fill:
   - Build Command: `npm run build`
   - Publish Directory: `dist`
7. Click **"Deploy site"**.
8. Once deployed, go to **Site settings** to change the default auto-generated URL to something more professional (e.g., `sreenivasan-portfolio.netlify.app`).

## Important Configuration Note
For Single Page Applications (SPAs) like React hosted on Netlify, you might need a `_redirects` file in your `public` folder containing:
```
/*    /index.html   200
```
*(Note: Your portfolio currently uses react-scroll on a single page instead of react-router, so you don't strictly need this, but it's good practice to have!)*

Good luck with your interviews and career!
