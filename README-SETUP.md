# Setup Instructions for GitHub

## Quick Setup Commands

After creating your GitHub repository, run these commands in your local project directory:

```bash
# Initialize git repository
git init

# Add all files
git add .

# Create initial commit
git commit -m "Initial commit: humkX Enterprise AI Platform"

# Set main branch
git branch -M main

# Add your GitHub repository as origin (replace with your actual repo URL)
git remote add origin https://github.com/YOUR_ORG/humkx-enterprise-ai-platform.git

# Push to GitHub
git push -u origin main
```

## Repository URL Format

Replace `YOUR_ORG` and `REPO_NAME` with your actual values:
```
https://github.com/YOUR_ORG/REPO_NAME.git
```

## Environment Setup

1. Copy `.env.example` to `.env` in both root and server directories
2. Update the environment variables as needed
3. The `.env` files are gitignored for security

## Next Steps

1. Set up GitHub Actions for CI/CD (optional)
2. Configure branch protection rules
3. Add collaborators to the repository
4. Set up issue and PR templates