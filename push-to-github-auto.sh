#!/bin/bash

echo "╔═══════════════════════════════════════════════════════════════════╗"
echo "║                                                                   ║"
echo "║         🚀 PUSH DZIRE REMART TO GITHUB - AUTOMATED 🚀            ║"
echo "║                                                                   ║"
echo "╚═══════════════════════════════════════════════════════════════════╝"
echo ""

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Get user inputs
echo -e "${YELLOW}STEP 1: Enter Your Information${NC}"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""

read -p "Your Name (e.g., Abhishek Singh): " USER_NAME
read -p "Your Email (e.g., abhishek@gmail.com): " USER_EMAIL
read -p "Your GitHub Username (e.g., abhishek123): " GITHUB_USERNAME

echo ""
echo -e "${BLUE}✓ Got it!${NC}"
echo "  Name: $USER_NAME"
echo "  Email: $USER_EMAIL"
echo "  GitHub: github.com/$GITHUB_USERNAME/dzire-remart"
echo ""

read -p "Is this correct? (y/n): " CONFIRM
if [ "$CONFIRM" != "y" ] && [ "$CONFIRM" != "Y" ]; then
    echo -e "${RED}✗ Cancelled. Run the script again.${NC}"
    exit 1
fi

echo ""
echo -e "${YELLOW}STEP 2: Setting Up Git${NC}"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""

# Initialize Git if not already initialized
if [ ! -d ".git" ]; then
    echo "1️⃣  Initializing Git..."
    git init
    echo -e "${GREEN}   ✓ Git initialized${NC}"
else
    echo -e "${BLUE}1️⃣  Git already initialized${NC}"
fi

# Configure Git
echo "2️⃣  Configuring Git..."
git config --global user.name "$USER_NAME"
git config --global user.email "$USER_EMAIL"
echo -e "${GREEN}   ✓ Git configured${NC}"

# Add all files
echo "3️⃣  Adding all files..."
git add .
echo -e "${GREEN}   ✓ Files added${NC}"

# Commit
echo "4️⃣  Creating commit..."
git commit -m "Initial commit - Dzire ReMart E-commerce Platform"
echo -e "${GREEN}   ✓ Commit created${NC}"

# Check if remote already exists
if git remote | grep -q "^origin$"; then
    echo "5️⃣  Removing old remote..."
    git remote remove origin
fi

# Add remote
echo "5️⃣  Adding GitHub remote..."
git remote add origin "https://github.com/$GITHUB_USERNAME/dzire-remart.git"
echo -e "${GREEN}   ✓ Remote added${NC}"

# Set branch to main
echo "6️⃣  Setting branch to main..."
git branch -M main
echo -e "${GREEN}   ✓ Branch set${NC}"

echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo -e "${YELLOW}STEP 3: Create GitHub Repository${NC}"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo "Before pushing, you MUST create a repository on GitHub:"
echo ""
echo "1. Go to: ${BLUE}https://github.com/new${NC}"
echo "2. Repository name: ${GREEN}dzire-remart${NC}"
echo "3. Choose: ${GREEN}Public${NC}"
echo "4. ${RED}DO NOT${NC} check 'Initialize with README'"
echo "5. Click ${GREEN}'Create repository'${NC}"
echo ""
read -p "Have you created the repository? (y/n): " REPO_CREATED

if [ "$REPO_CREATED" != "y" ] && [ "$REPO_CREATED" != "Y" ]; then
    echo ""
    echo -e "${RED}✗ Please create the repository first, then run this script again.${NC}"
    exit 1
fi

echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo -e "${YELLOW}STEP 4: Authentication Token${NC}"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo "You'll need a Personal Access Token (NOT your password!):"
echo ""
echo "1. Go to: ${BLUE}https://github.com/settings/tokens${NC}"
echo "2. Click ${GREEN}'Generate new token (classic)'${NC}"
echo "3. Note: 'Dzire ReMart'"
echo "4. Select: ${GREEN}✓ repo${NC} (all repo checkboxes)"
echo "5. Click ${GREEN}'Generate token'${NC}"
echo "6. ${YELLOW}COPY THE TOKEN${NC} (you'll only see it once!)"
echo ""
read -p "Have you generated the token? (y/n): " TOKEN_READY

if [ "$TOKEN_READY" != "y" ] && [ "$TOKEN_READY" != "Y" ]; then
    echo ""
    echo -e "${YELLOW}⚠ Generate the token before continuing.${NC}"
    echo "When ready, press Enter to continue or Ctrl+C to cancel..."
    read
fi

echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo -e "${YELLOW}STEP 5: Pushing to GitHub${NC}"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo -e "${GREEN}7️⃣  Pushing to GitHub...${NC}"
echo ""
echo "When asked for credentials:"
echo "  Username: ${GREEN}$GITHUB_USERNAME${NC}"
echo "  Password: ${YELLOW}Paste your Personal Access Token${NC}"
echo ""

# Push to GitHub
git push -u origin main

# Check if push was successful
if [ $? -eq 0 ]; then
    echo ""
    echo "╔═══════════════════════════════════════════════════════════════════╗"
    echo "║                                                                   ║"
    echo "║                  ✅ SUCCESS! CODE IS ON GITHUB! ✅                ║"
    echo "║                                                                   ║"
    echo "╚═══════════════════════════════════════════════════════════════════╝"
    echo ""
    echo -e "${GREEN}🎉 Your Dzire ReMart project is now on GitHub!${NC}"
    echo ""
    echo "View your repository:"
    echo "👉 ${BLUE}https://github.com/$GITHUB_USERNAME/dzire-remart${NC}"
    echo ""
    echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
    echo -e "${YELLOW}🚀 NEXT STEP: DEPLOY TO VERCEL${NC}"
    echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
    echo ""
    echo "1. Go to: ${BLUE}https://vercel.com/signup${NC}"
    echo "2. Sign up with GitHub"
    echo "3. Import 'dzire-remart' project"
    echo "4. Add environment variables"
    echo "5. Deploy!"
    echo ""
    echo "See ${GREEN}HOST_INSTRUCTIONS.txt${NC} for detailed deployment guide."
    echo ""
else
    echo ""
    echo -e "${RED}✗ Push failed. Please check the error above.${NC}"
    echo ""
    echo "Common issues:"
    echo "1. Repository doesn't exist - create it at https://github.com/new"
    echo "2. Wrong credentials - make sure you use Personal Access Token"
    echo "3. Network issues - check your internet connection"
    echo ""
fi

