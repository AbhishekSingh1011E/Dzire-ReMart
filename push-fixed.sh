#!/bin/bash

echo "╔═══════════════════════════════════════════════════════════════════╗"
echo "║                                                                   ║"
echo "║         🚀 PUSH TO GITHUB - FIXED VERSION 🚀                     ║"
echo "║                                                                   ║"
echo "╚═══════════════════════════════════════════════════════════════════╝"
echo ""

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m'

echo -e "${YELLOW}STEP 1: Find Your GitHub Username${NC}"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo "⚠️  Your GitHub USERNAME (not your name!)"
echo ""
echo "Examples: abhishek123, abhisheksingh, abhishek-s"
echo "❌ NOT: 'Abhishek Singh' (no spaces allowed!)"
echo ""
echo "To find it:"
echo "1. Go to: https://github.com"
echo "2. Sign in"
echo "3. Click your profile picture"
echo "4. Your username is shown (e.g., @abhishek123)"
echo ""

while true; do
    read -p "Enter your GitHub username (no spaces!): " GITHUB_USERNAME
    
    # Check for spaces
    if [[ "$GITHUB_USERNAME" =~ \  ]]; then
        echo -e "${RED}✗ Error: Username cannot contain spaces!${NC}"
        echo "Try again..."
        continue
    fi
    
    # Check if empty
    if [ -z "$GITHUB_USERNAME" ]; then
        echo -e "${RED}✗ Error: Username cannot be empty!${NC}"
        continue
    fi
    
    break
done

echo ""
echo -e "${GREEN}✓ Good! Your username: $GITHUB_USERNAME${NC}"
echo "Repository will be: https://github.com/$GITHUB_USERNAME/dzire-remart"
echo ""

read -p "Is this correct? (y/n): " CONFIRM
if [ "$CONFIRM" != "y" ] && [ "$CONFIRM" != "Y" ]; then
    echo -e "${RED}✗ Cancelled. Run the script again.${NC}"
    exit 1
fi

echo ""
echo -e "${YELLOW}STEP 2: Fixing Remote URL${NC}"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""

# Remove old remote if exists
echo "1️⃣  Removing old remote..."
git remote remove origin 2>/dev/null
echo -e "${GREEN}   ✓ Old remote removed${NC}"

# Add new remote
echo "2️⃣  Adding correct remote..."
git remote add origin "https://github.com/$GITHUB_USERNAME/dzire-remart.git"
echo -e "${GREEN}   ✓ Remote added${NC}"

echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo -e "${YELLOW}STEP 3: Create GitHub Repository${NC}"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo "Before pushing, create the repository on GitHub:"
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
    echo -e "${RED}✗ Please create the repository first!${NC}"
    echo "Go to: https://github.com/new"
    echo "Then run this script again: ./push-fixed.sh"
    exit 1
fi

echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo -e "${YELLOW}STEP 4: Get Personal Access Token${NC}"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo "You need a Personal Access Token (NOT your password!):"
echo ""
echo "1. Go to: ${BLUE}https://github.com/settings/tokens${NC}"
echo "2. Click ${GREEN}'Generate new token (classic)'${NC}"
echo "3. Note: 'Dzire ReMart'"
echo "4. Select: ${GREEN}✓ repo${NC} (check all repo boxes)"
echo "5. Click ${GREEN}'Generate token'${NC}"
echo "6. ${YELLOW}COPY THE TOKEN${NC} (you'll only see it once!)"
echo ""
read -p "Have you generated the token? (y/n): " TOKEN_READY

if [ "$TOKEN_READY" != "y" ] && [ "$TOKEN_READY" != "Y" ]; then
    echo ""
    echo -e "${YELLOW}⚠ Generate the token first!${NC}"
    echo "Then press Enter to continue..."
    read
fi

echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo -e "${YELLOW}STEP 5: Pushing to GitHub${NC}"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo -e "${GREEN}3️⃣  Pushing your code...${NC}"
echo ""
echo "When asked for credentials:"
echo "  Username: ${GREEN}$GITHUB_USERNAME${NC}"
echo "  Password: ${YELLOW}Paste your Personal Access Token${NC}"
echo ""
echo "Press Enter to start pushing..."
read

# Push to GitHub
git push -u origin main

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
    echo "View it here:"
    echo "👉 ${BLUE}https://github.com/$GITHUB_USERNAME/dzire-remart${NC}"
    echo ""
    echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
    echo -e "${YELLOW}🚀 NEXT: Deploy to Vercel${NC}"
    echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
    echo ""
    echo "1. Go to: ${BLUE}https://vercel.com${NC}"
    echo "2. Sign up with GitHub"
    echo "3. Import 'dzire-remart'"
    echo "4. Deploy!"
    echo ""
else
    echo ""
    echo -e "${RED}✗ Push failed!${NC}"
    echo ""
    echo "Common problems:"
    echo "1. Repository not created → Go to https://github.com/new"
    echo "2. Wrong credentials → Use Personal Access Token, not password"
    echo "3. Wrong username → Make sure it matches your GitHub username"
    echo ""
    echo "Need help? Open: EASY_FIX_GITHUB.txt"
fi

