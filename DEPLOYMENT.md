# GitHub Pages Deployment Guide

This portfolio is configured for automatic deployment to GitHub Pages using GitHub Actions.

## 🚀 Quick Deployment

### Option 1: Automatic Deployment (Recommended)
1. Push your code to the `main` or `master` branch
2. The GitHub Action will automatically build and deploy your portfolio
3. Your portfolio will be available at: `https://[your-username].github.io/Portfolio1/`

### Option 2: Manual Deployment
1. Run the build command:
   ```bash
   cd app
   npm install
   npm run build
   ```
2. Push the `dist` folder contents to the `gh-pages` branch

## 📁 Project Structure
```
/workspace/
├── .github/workflows/deploy.yml  # GitHub Actions workflow
├── app/
│   ├── dist/                     # Built files (auto-generated)
│   ├── src/                      # Source files
│   ├── package.json              # Dependencies and scripts
│   └── vite.config.js            # Vite configuration
└── DEPLOYMENT.md                 # This file
```

## ⚙️ Configuration

### Vite Configuration
The `vite.config.js` is configured with:
- Base path: `/Portfolio1/` for GitHub Pages
- Build output: `dist` folder
- Minification: esbuild
- Asset optimization enabled

### GitHub Actions Workflow
The workflow (`.github/workflows/deploy.yml`) includes:
- Automatic build on push to main/master
- Node.js 18 setup
- Dependency installation
- Production build
- Automatic deployment to GitHub Pages

## 🔧 Customization

### Changing the Repository Name
If your repository is not named "Portfolio1", update the base path in `vite.config.js`:
```javascript
base: process.env.NODE_ENV === 'production' ? '/your-repo-name/' : '/',
```

### Custom Domain
To use a custom domain:
1. Add a `CNAME` file in the `app/dist` folder with your domain
2. Configure your domain's DNS to point to GitHub Pages

## 🐛 Troubleshooting

### Build Issues
- Ensure all dependencies are installed: `npm install`
- Check for TypeScript/JavaScript errors in the console
- Verify all asset paths are correct

### Deployment Issues
- Check GitHub Actions logs in the "Actions" tab
- Ensure the repository has GitHub Pages enabled
- Verify the workflow has the correct permissions

### Local Testing
To test the production build locally:
```bash
cd app
npm run build
npm run preview
```

## 📝 Notes
- The `.nojekyll` file is automatically created to bypass Jekyll processing
- All assets are optimized for production
- The build process minifies CSS and JavaScript for better performance