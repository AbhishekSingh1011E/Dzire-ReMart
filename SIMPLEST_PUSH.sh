#!/bin/bash

echo "════════════════════════════════════════════════════════════════"
echo "           PUSHING DZIRE REMART TO GITHUB"
echo "════════════════════════════════════════════════════════════════"
echo ""

# Go to project
cd /Users/abhisheksingh/ecom

# Add and commit any changes
echo "📦 Preparing files..."
git add .
git commit -m "Update Dzire ReMart project" 2>/dev/null || echo "No new changes to commit"

# Push to GitHub
echo ""
echo "🚀 Pushing to GitHub..."
echo ""
echo "⚠️  When asked, enter:"
echo "   Username: AbhishekSingh1011E"
echo "   Password: [Your Personal Access Token]"
echo ""
echo "Don't have a token? Get it here: https://github.com/settings/tokens/new"
echo ""

git push -u origin main

if [ $? -eq 0 ]; then
    echo ""
    echo "════════════════════════════════════════════════════════════════"
    echo "           ✅ SUCCESS! CODE IS ON GITHUB! ✅"
    echo "════════════════════════════════════════════════════════════════"
    echo ""
    echo "View your project:"
    echo "👉 https://github.com/AbhishekSingh1011E/Dzire-ReMart"
    echo ""
else
    echo ""
    echo "════════════════════════════════════════════════════════════════"
    echo "           ❌ PUSH FAILED"
    echo "════════════════════════════════════════════════════════════════"
    echo ""
    echo "Get your token: https://github.com/settings/tokens/new"
    echo "Then run this script again: ./SIMPLEST_PUSH.sh"
    echo ""
fi

