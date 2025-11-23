#!/bin/bash

echo "╔═══════════════════════════════════════════════════════════╗"
echo "║                                                           ║"
echo "║        🔍 DZIRE REMART - DEPLOYMENT READINESS CHECK      ║"
echo "║                                                           ║"
echo "╚═══════════════════════════════════════════════════════════╝"
echo ""

READY=true

# Check 1: package.json exists
echo "1️⃣  Checking package.json..."
if [ -f "package.json" ]; then
    echo "   ✅ package.json found"
else
    echo "   ❌ package.json not found"
    READY=false
fi

# Check 2: node_modules exists
echo ""
echo "2️⃣  Checking dependencies..."
if [ -d "node_modules" ]; then
    echo "   ✅ node_modules exists"
else
    echo "   ❌ node_modules missing - run: npm install"
    READY=false
fi

# Check 3: .gitignore exists
echo ""
echo "3️⃣  Checking .gitignore..."
if [ -f ".gitignore" ]; then
    echo "   ✅ .gitignore found"
else
    echo "   ⚠️  .gitignore not found (recommended)"
fi

# Check 4: Build works
echo ""
echo "4️⃣  Testing build..."
if npm run build > /dev/null 2>&1; then
    echo "   ✅ Build successful"
    rm -rf .next
else
    echo "   ❌ Build failed - fix errors before deploying"
    READY=false
fi

# Check 5: vercel.json exists
echo ""
echo "5️⃣  Checking vercel.json..."
if [ -f "vercel.json" ]; then
    echo "   ✅ vercel.json found"
else
    echo "   ⚠️  vercel.json not found (optional but recommended)"
fi

# Check 6: .vercelignore exists
echo ""
echo "6️⃣  Checking .vercelignore..."
if [ -f ".vercelignore" ]; then
    echo "   ✅ .vercelignore found"
else
    echo "   ⚠️  .vercelignore not found (optional)"
fi

# Check 7: Environment variables documented
echo ""
echo "7️⃣  Checking environment variables..."
if [ -f ".env.local" ]; then
    echo "   ✅ .env.local exists (don't commit this!)"
    if grep -q "MONGODB_URI" .env.local; then
        echo "   ✅ MONGODB_URI found"
    else
        echo "   ⚠️  MONGODB_URI not found in .env.local"
    fi
else
    echo "   ⚠️  .env.local not found"
fi

# Check 8: Git initialized
echo ""
echo "8️⃣  Checking Git..."
if [ -d ".git" ]; then
    echo "   ✅ Git initialized"
else
    echo "   ⚠️  Git not initialized - run: git init"
fi

# Check 9: No sensitive files in git
echo ""
echo "9️⃣  Checking for sensitive files..."
if git check-ignore -q .env.local 2>/dev/null; then
    echo "   ✅ .env.local is gitignored"
else
    echo "   ⚠️  .env.local might not be gitignored"
fi

# Final verdict
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
if [ "$READY" = true ]; then
    echo ""
    echo "   ✅ YOUR APP IS READY FOR DEPLOYMENT! 🚀"
    echo ""
    echo "   Next steps:"
    echo "   1. Push to GitHub"
    echo "   2. Deploy to Vercel"
    echo "   3. Add environment variables in Vercel"
    echo ""
    echo "   See DEPLOY_NOW.md for detailed instructions"
    echo ""
else
    echo ""
    echo "   ❌ PLEASE FIX ISSUES ABOVE BEFORE DEPLOYING"
    echo ""
fi
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""

# Show file sizes
echo "📊 Project Size:"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
du -sh . 2>/dev/null | awk '{print "   Total: " $1}'
du -sh node_modules 2>/dev/null | awk '{print "   node_modules: " $1}'
echo ""

# Show required environment variables
echo "🔑 Required Environment Variables for Vercel:"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "   1. MONGODB_URI"
echo "   2. NEXTAUTH_URL"
echo "   3. NEXTAUTH_SECRET"
echo "   4. RAZORPAY_KEY_ID"
echo "   5. RAZORPAY_KEY_SECRET"
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

