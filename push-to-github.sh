#!/bin/bash

echo "╔═══════════════════════════════════════════════════════════╗"
echo "║                                                           ║"
echo "║          🚀 PUSH DZIRE REMART TO GITHUB 🚀               ║"
echo "║                                                           ║"
echo "╚═══════════════════════════════════════════════════════════╝"
echo ""

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    echo "❌ Error: Not in project directory!"
    echo "Run: cd /Users/abhisheksingh/ecom"
    exit 1
fi

echo "📋 Before we start, make sure you have:"
echo "   1. Created a GitHub account"
echo "   2. Created a repository called 'dzire-remart'"
echo ""
read -p "Have you created the GitHub repository? (y/n): " REPO_CREATED

if [ "$REPO_CREATED" != "y" ]; then
    echo ""
    echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
    echo "Please create a GitHub repository first:"
    echo "1. Go to: https://github.com/new"
    echo "2. Repository name: dzire-remart"
    echo "3. Make it Public or Private"
    echo "4. DO NOT initialize with README"
    echo "5. Click 'Create repository'"
    echo ""
    echo "Then run this script again!"
    echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
    exit 0
fi

echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "Great! Let's set up Git..."
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""

# Get GitHub username
read -p "Enter your GitHub username: " GITHUB_USERNAME

if [ -z "$GITHUB_USERNAME" ]; then
    echo "❌ Error: GitHub username is required!"
    exit 1
fi

echo ""
echo "1️⃣  Initializing Git repository..."

# Check if .git exists
if [ -d ".git" ]; then
    echo "   ℹ️  Git already initialized"
else
    git init
    echo "   ✅ Git initialized"
fi

echo ""
echo "2️⃣  Configuring Git user (if needed)..."

# Check if git user is configured
if [ -z "$(git config --global user.name)" ]; then
    read -p "   Enter your name for Git commits: " GIT_NAME
    git config --global user.name "$GIT_NAME"
fi

if [ -z "$(git config --global user.email)" ]; then
    read -p "   Enter your email for Git commits: " GIT_EMAIL
    git config --global user.email "$GIT_EMAIL"
fi

echo "   ✅ Git configured"
echo "      Name: $(git config --global user.name)"
echo "      Email: $(git config --global user.email)"

echo ""
echo "3️⃣  Adding files to Git..."
git add .
echo "   ✅ Files added"

echo ""
echo "4️⃣  Creating commit..."
git commit -m "Initial commit - Dzire ReMart ready for deployment"
if [ $? -eq 0 ]; then
    echo "   ✅ Commit created"
else
    echo "   ℹ️  No changes to commit or already committed"
fi

echo ""
echo "5️⃣  Adding GitHub remote..."

# Check if remote already exists
if git remote | grep -q "origin"; then
    echo "   ℹ️  Remote 'origin' already exists"
    echo "   Current remote: $(git remote get-url origin)"
    read -p "   Do you want to update it? (y/n): " UPDATE_REMOTE
    if [ "$UPDATE_REMOTE" = "y" ]; then
        git remote remove origin
        git remote add origin "https://github.com/$GITHUB_USERNAME/dzire-remart.git"
        echo "   ✅ Remote updated"
    fi
else
    git remote add origin "https://github.com/$GITHUB_USERNAME/dzire-remart.git"
    echo "   ✅ Remote added: https://github.com/$GITHUB_USERNAME/dzire-remart.git"
fi

echo ""
echo "6️⃣  Setting main branch..."
git branch -M main
echo "   ✅ Branch set to 'main'"

echo ""
echo "7️⃣  Pushing to GitHub..."
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "⚠️  You might be asked for credentials:"
echo "   Username: $GITHUB_USERNAME"
echo "   Password: Use Personal Access Token (not your GitHub password!)"
echo ""
echo "   Get token here: https://github.com/settings/tokens"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""

git push -u origin main

if [ $? -eq 0 ]; then
    echo ""
    echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
    echo "   ✅ SUCCESS! Code pushed to GitHub! 🎉"
    echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
    echo ""
    echo "View your code at:"
    echo "https://github.com/$GITHUB_USERNAME/dzire-remart"
    echo ""
    echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
    echo "🚀 NEXT STEP: DEPLOY TO VERCEL"
    echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
    echo ""
    echo "1. Go to: https://vercel.com/signup"
    echo "2. Sign up with GitHub"
    echo "3. Import 'dzire-remart' repository"
    echo "4. Add environment variables (see HOST_INSTRUCTIONS.txt)"
    echo "5. Click 'Deploy'"
    echo "6. Your app will be live in 2-3 minutes!"
    echo ""
    echo "See HOST_INSTRUCTIONS.txt for detailed deployment steps."
    echo ""
else
    echo ""
    echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
    echo "   ❌ Push failed!"
    echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
    echo ""
    echo "Common issues:"
    echo "1. Wrong username - You entered: $GITHUB_USERNAME"
    echo "2. Repository doesn't exist - Create it at: https://github.com/new"
    echo "3. Authentication failed - Use Personal Access Token, not password"
    echo "   Get token: https://github.com/settings/tokens"
    echo ""
    echo "See PUSH_TO_GITHUB.txt for detailed troubleshooting."
    echo ""
fi

