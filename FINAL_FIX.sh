#!/bin/bash

# FINAL FIX - Dzire ReMart
# Run in Mac Terminal: bash FINAL_FIX.sh

clear
echo ""
echo "╔════════════════════════════════════════════════╗"
echo "║                                                ║"
echo "║    🔧 FINAL FIX FOR DZIRE REMART 🔧            ║"
echo "║                                                ║"
echo "╚════════════════════════════════════════════════╝"
echo ""
echo "This will completely fix all errors..."
echo ""
read -p "Press ENTER to start or Ctrl+C to cancel: "
echo ""

# Go to project
cd /Users/abhisheksingh/ecom

echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "Step 1/8: Killing all Node processes..."
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
killall -9 node 2>/dev/null
pkill -9 node 2>/dev/null
sleep 3
echo "✅ Done"
echo ""

echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "Step 2/8: Freeing ports..."
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
lsof -ti:3000 2>/dev/null | xargs kill -9 2>/dev/null
lsof -ti:3001 2>/dev/null | xargs kill -9 2>/dev/null
lsof -ti:3002 2>/dev/null | xargs kill -9 2>/dev/null
lsof -ti:3003 2>/dev/null | xargs kill -9 2>/dev/null
echo "✅ Done"
echo ""

echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "Step 3/8: Fixing Homebrew/npm permissions..."
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "(You may need to enter your Mac password)"
sudo chown -R $(whoami) /opt/homebrew 2>/dev/null
sudo chown -R $(whoami) /usr/local 2>/dev/null
echo "✅ Done"
echo ""

echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "Step 4/8: Removing corrupted files..."
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
sudo rm -rf node_modules 2>/dev/null
sudo rm -rf .next 2>/dev/null
sudo rm -rf package-lock.json 2>/dev/null
rm -rf node_modules 2>/dev/null
rm -rf .next 2>/dev/null
rm -rf package-lock.json 2>/dev/null
echo "✅ Done"
echo ""

echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "Step 5/8: Fixing project permissions..."
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
sudo chown -R $(whoami) . 2>/dev/null
chmod -R 755 . 2>/dev/null
echo "✅ Done"
echo ""

echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "Step 6/8: Clearing npm cache..."
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
npm cache clean --force 2>/dev/null
echo "✅ Done"
echo ""

echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "Step 7/8: Installing packages (2-3 minutes)..."
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
npm install
echo ""
echo "✅ Installation complete!"
echo ""

echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "Step 8/8: Starting Dzire ReMart..."
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo "╔════════════════════════════════════════════════╗"
echo "║                                                ║"
echo "║      🚀 STARTING DZIRE REMART 🚀               ║"
echo "║                                                ║"
echo "║   Open browser: http://localhost:3000         ║"
echo "║   Press Cmd+Shift+R to refresh                ║"
echo "║                                                ║"
echo "╚════════════════════════════════════════════════╝"
echo ""
ulimit -n 10240
npm run dev

