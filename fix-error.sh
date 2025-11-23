#!/bin/bash

echo "╔═══════════════════════════════════════════════════════════╗"
echo "║                                                           ║"
echo "║        🔧 FIXING DZIRE REMART - COMPLETE FIX 🔧          ║"
echo "║                                                           ║"
echo "╚═══════════════════════════════════════════════════════════╝"
echo ""

# Step 1: Kill ALL node processes on ALL ports
echo "1️⃣  Killing all Node processes..."
killall -9 node 2>/dev/null && echo "   ✅ Killed old processes" || echo "   ℹ️  No processes found"
sleep 2

# Step 2: Free up ports 3000, 3001, 3002
echo ""
echo "2️⃣  Freeing up ports..."
lsof -ti:3000 | xargs kill -9 2>/dev/null || true
lsof -ti:3001 | xargs kill -9 2>/dev/null || true
lsof -ti:3002 | xargs kill -9 2>/dev/null || true
echo "   ✅ Ports cleared"
sleep 1

# Step 3: Increase file limit (fix EMFILE error)
echo ""
echo "3️⃣  Increasing file limit..."
ulimit -n 10240
echo "   ✅ File limit set to: $(ulimit -n)"

# Step 4: Fix .env.local permissions
echo ""
echo "4️⃣  Fixing .env.local permissions..."
if [ -f .env.local ]; then
    chmod 644 .env.local
    chown $(whoami) .env.local
    echo "   ✅ .env.local permissions fixed"
else
    echo "   ℹ️  .env.local not found (creating one)"
    touch .env.local
    chmod 644 .env.local
fi

# Step 5: Fix all project permissions
echo ""
echo "5️⃣  Fixing all file permissions..."
chmod -R 755 . 2>/dev/null || echo "   ⚠️  Some files couldn't be changed"
echo "   ✅ Permissions fixed"

# Step 6: Clean cache completely
echo ""
echo "6️⃣  Cleaning caches..."
rm -rf .next
echo "   ✅ Next.js cache cleared"

# Step 7: Verify node_modules is good
echo ""
echo "7️⃣  Checking node_modules..."
if [ -d "node_modules" ]; then
    echo "   ✅ node_modules exists"
else
    echo "   ⚠️  node_modules missing! Run: npm install"
    exit 1
fi

# Step 8: Start server with proper settings
echo ""
echo "8️⃣  Starting Dzire ReMart..."
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "   🚀 Server will start on http://localhost:3000"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""

# Set environment and start
export NODE_OPTIONS="--max-old-space-size=4096"
npm run dev
