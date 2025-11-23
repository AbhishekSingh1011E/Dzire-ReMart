# 🚀 Deploy Dzire ReMart - Complete Guide

## 📋 What You'll Get
- ✅ Live website accessible from anywhere
- ✅ Custom domain (optional)
- ✅ Free hosting on Vercel
- ✅ Cloud MongoDB database
- ✅ Automatic deployments from GitHub

---

## 🎯 Deployment Stack
- **Hosting**: Vercel (Free)
- **Database**: MongoDB Atlas (Free)
- **Domain**: yourapp.vercel.app (Free)

---

## 📝 Prerequisites

Before deploying, make sure:
- ✅ Your app works locally (run `npm run dev`)
- ✅ You have a GitHub account
- ✅ You have a Vercel account (free)
- ✅ You have a MongoDB Atlas account (free)

---

## 🔥 STEP 1: Prepare Your Code

### 1.1 Create `.vercelignore` file

Create this file to exclude unnecessary files:

```bash
node_modules
.next
.env.local
.DS_Store
*.log
```

### 1.2 Update `package.json` (Already done ✅)

Your build scripts are already correct:
```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start"
  }
}
```

### 1.3 Create `vercel.json` for configuration

This file tells Vercel how to handle your app:

```json
{
  "version": 2,
  "builds": [
    {
      "src": "package.json",
      "use": "@vercel/next"
    }
  ],
  "env": {
    "MONGODB_URI": "@mongodb_uri",
    "NEXTAUTH_URL": "@nextauth_url",
    "NEXTAUTH_SECRET": "@nextauth_secret",
    "RAZORPAY_KEY_ID": "@razorpay_key_id",
    "RAZORPAY_KEY_SECRET": "@razorpay_key_secret"
  }
}
```

---

## 🗄️ STEP 2: Setup MongoDB Atlas (Cloud Database)

### 2.1 Create MongoDB Atlas Account
1. Go to: https://www.mongodb.com/cloud/atlas/register
2. Sign up (free)
3. Choose "Free Shared Cluster" (M0)

### 2.2 Create a Cluster
1. Choose **AWS** as cloud provider
2. Choose region closest to you (e.g., Mumbai for India)
3. Cluster Name: `Dzire-ReMart-Cluster`
4. Click **"Create Cluster"** (takes 3-5 minutes)

### 2.3 Create Database User
1. Click **"Database Access"** (left sidebar)
2. Click **"Add New Database User"**
3. Username: `dzire_admin`
4. Password: Generate a strong password (SAVE THIS!)
5. Database User Privileges: **"Read and write to any database"**
6. Click **"Add User"**

### 2.4 Whitelist All IP Addresses
1. Click **"Network Access"** (left sidebar)
2. Click **"Add IP Address"**
3. Click **"Allow Access from Anywhere"** (0.0.0.0/0)
4. Click **"Confirm"**

### 2.5 Get Connection String
1. Click **"Database"** (left sidebar)
2. Click **"Connect"** on your cluster
3. Click **"Connect your application"**
4. Copy the connection string (looks like):
   ```
   mongodb+srv://dzire_admin:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```
5. **Replace `<password>` with your actual password**
6. **Add database name**: Change to:
   ```
   mongodb+srv://dzire_admin:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/dzire-remart?retryWrites=true&w=majority
   ```

**SAVE THIS CONNECTION STRING!** You'll need it for Vercel.

---

## 🐙 STEP 3: Push to GitHub

### 3.1 Initialize Git (if not already done)

```bash
cd /Users/abhisheksingh/ecom
git init
git add .
git commit -m "Prepare Dzire ReMart for deployment"
```

### 3.2 Create GitHub Repository
1. Go to: https://github.com/new
2. Repository name: `dzire-remart`
3. Description: `Amazon-style E-commerce Platform`
4. Choose **Public** or **Private**
5. **DO NOT** initialize with README
6. Click **"Create repository"**

### 3.3 Push Code to GitHub

```bash
git remote add origin https://github.com/YOUR_USERNAME/dzire-remart.git
git branch -M main
git push -u origin main
```

Replace `YOUR_USERNAME` with your GitHub username.

---

## ☁️ STEP 4: Deploy to Vercel

### 4.1 Sign Up / Login to Vercel
1. Go to: https://vercel.com/signup
2. Click **"Continue with GitHub"**
3. Authorize Vercel to access your GitHub

### 4.2 Import Your Project
1. Click **"Add New Project"**
2. Click **"Import"** next to `dzire-remart` repository
3. Configure Project:
   - **Framework Preset**: Next.js (auto-detected ✅)
   - **Root Directory**: `./` (default)
   - **Build Command**: `npm run build` (auto-filled)
   - **Output Directory**: `.next` (auto-filled)

### 4.3 Add Environment Variables

Click **"Environment Variables"** and add these:

| Name | Value |
|------|-------|
| `MONGODB_URI` | Your MongoDB Atlas connection string |
| `NEXTAUTH_URL` | `https://your-app-name.vercel.app` (you'll get this after deployment) |
| `NEXTAUTH_SECRET` | Run: `openssl rand -base64 32` (copy output) |
| `RAZORPAY_KEY_ID` | Your Razorpay Key ID |
| `RAZORPAY_KEY_SECRET` | Your Razorpay Key Secret |

**Generate NEXTAUTH_SECRET:**
```bash
openssl rand -base64 32
```

### 4.4 Deploy!
1. Click **"Deploy"**
2. Wait 2-3 minutes
3. 🎉 **Your app is live!**

You'll get a URL like: `https://dzire-remart.vercel.app`

---

## 🔄 STEP 5: Update NEXTAUTH_URL

### 5.1 After First Deployment
1. Copy your Vercel URL (e.g., `https://dzire-remart.vercel.app`)
2. Go to Vercel Dashboard → Your Project → **Settings** → **Environment Variables**
3. Edit `NEXTAUTH_URL` and set it to your actual Vercel URL
4. Click **"Save"**
5. Go to **Deployments** tab
6. Click **"..."** on latest deployment → **"Redeploy"**

---

## 🗃️ STEP 6: Seed Your Production Database

### 6.1 Visit Your Seed Endpoint
Open in browser:
```
https://your-app-name.vercel.app/api/seed
```

You should see:
```json
{
  "success": true,
  "message": "Database seeded successfully!",
  "productsCount": 18
}
```

### 6.2 Create Demo User

Run this locally with your production MongoDB URI:

```bash
# In your Mac Terminal
cd /Users/abhisheksingh/ecom

# Create a script to add demo user
node -e "
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  createdAt: { type: Date, default: Date.now }
});

const User = mongoose.models.User || mongoose.model('User', userSchema);

async function createUser() {
  try {
    await mongoose.connect('YOUR_PRODUCTION_MONGODB_URI');
    const hashedPassword = await bcrypt.hash('demo123', 12);
    await User.create({
      name: 'Demo User',
      email: 'demo@example.com',
      password: hashedPassword
    });
    console.log('✅ Demo user created!');
    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

createUser();
"
```

Replace `YOUR_PRODUCTION_MONGODB_URI` with your MongoDB Atlas connection string.

---

## 🎨 STEP 7: Custom Domain (Optional)

### 7.1 Add Custom Domain
1. Go to Vercel Dashboard → Your Project → **Settings** → **Domains**
2. Enter your domain (e.g., `dzireremart.com`)
3. Follow Vercel's DNS instructions
4. Update `NEXTAUTH_URL` to your custom domain

---

## 🔐 STEP 8: Configure Razorpay for Production

### 8.1 Update Razorpay Settings
1. Login to Razorpay Dashboard
2. Go to **Settings** → **Webhooks**
3. Add webhook URL:
   ```
   https://your-app-name.vercel.app/api/payment/webhook
   ```
4. Select events: `payment.captured`, `payment.failed`

### 8.2 Switch to Production Keys
1. In Razorpay Dashboard, switch to **"Live Mode"**
2. Copy your **Live Key ID** and **Live Key Secret**
3. Update environment variables in Vercel

---

## 📊 STEP 9: Test Your Deployed App

### 9.1 Test Checklist
- [ ] Homepage loads correctly
- [ ] Products display properly
- [ ] Search works
- [ ] Login/Signup works
- [ ] Add to cart works
- [ ] Checkout flow works
- [ ] Payment integration works (test mode)
- [ ] Order history displays
- [ ] Browse Categories menu works
- [ ] Mobile responsive design works

### 9.2 Test URLs
```
https://your-app-name.vercel.app/
https://your-app-name.vercel.app/products
https://your-app-name.vercel.app/categories
https://your-app-name.vercel.app/login
https://your-app-name.vercel.app/cart
https://your-app-name.vercel.app/checkout
```

---

## 🚀 STEP 10: Automatic Deployments

### 10.1 How It Works
Every time you push to GitHub, Vercel automatically:
1. Detects the push
2. Builds your app
3. Deploys the new version
4. Updates your live site

### 10.2 Deploy Updates
```bash
# Make changes to your code
git add .
git commit -m "Update feature"
git push origin main

# Vercel will automatically deploy! 🎉
```

---

## 🐛 Troubleshooting

### Issue 1: Build Failed
**Error**: `Module not found`
**Fix**: Make sure all dependencies are in `package.json`
```bash
npm install
git add package.json package-lock.json
git commit -m "Update dependencies"
git push
```

### Issue 2: Database Connection Failed
**Error**: `MongoServerError: Authentication failed`
**Fix**: 
1. Check MongoDB Atlas username/password
2. Verify connection string in Vercel environment variables
3. Ensure Network Access allows all IPs (0.0.0.0/0)

### Issue 3: NextAuth Error
**Error**: `[next-auth][error][SIGNIN_OAUTH_ERROR]`
**Fix**:
1. Verify `NEXTAUTH_URL` matches your Vercel URL exactly
2. Regenerate `NEXTAUTH_SECRET`
3. Redeploy after updating

### Issue 4: Images Not Loading
**Fix**: Images are stored in MongoDB. Make sure:
1. Database is seeded (`/api/seed`)
2. Products have valid image URLs
3. CORS is not blocking images

### Issue 5: Payment Not Working
**Fix**:
1. Use Razorpay **Test Mode** keys for testing
2. Use Razorpay **Live Mode** keys for production
3. Verify webhook URL is set correctly

---

## 📈 Performance Optimization

### Enable Vercel Analytics (Optional)
1. Go to Vercel Dashboard → Your Project → **Analytics**
2. Click **"Enable Analytics"**
3. Get insights on page views, performance, etc.

### Enable ISR (Incremental Static Regeneration)
Already configured in your API routes with `revalidate = 0`.
For better performance, you can set:
```typescript
export const revalidate = 60; // Revalidate every 60 seconds
```

---

## 💰 Cost Breakdown

### Free Tier Includes:
- ✅ Vercel Hosting: Free (100GB bandwidth/month)
- ✅ MongoDB Atlas: Free (512MB storage)
- ✅ Custom Domain: Free (bring your own)
- ✅ SSL Certificate: Free (automatic)
- ✅ Automatic Deployments: Free
- ✅ Preview Deployments: Free

### Total Cost: **$0/month** 🎉

---

## 🎯 Quick Commands Reference

```bash
# Local Development
npm run dev                    # Start development server

# Deployment
git add .                      # Stage changes
git commit -m "Update"         # Commit changes
git push origin main           # Deploy to Vercel (automatic)

# View Logs
vercel logs                    # View deployment logs
```

---

## 📞 Support

### Vercel Support
- Docs: https://vercel.com/docs
- Discord: https://vercel.com/discord

### MongoDB Atlas Support
- Docs: https://www.mongodb.com/docs/atlas/
- Community: https://www.mongodb.com/community/forums/

---

## 🎉 Congratulations!

Your **Dzire ReMart** e-commerce platform is now live! 🚀

Share your URL with the world:
```
https://your-app-name.vercel.app
```

---

## 📝 Post-Deployment Checklist

- [ ] Homepage loads in < 3 seconds
- [ ] All products visible
- [ ] Search and filters work
- [ ] Login/Signup functional
- [ ] Cart and checkout work
- [ ] Payment integration tested
- [ ] Mobile responsive
- [ ] SEO optimized (meta tags)
- [ ] Analytics enabled
- [ ] Error tracking setup
- [ ] Backup strategy in place

---

## 🔒 Security Best Practices

1. **Never commit `.env.local`** (already in `.gitignore`)
2. **Use strong passwords** for MongoDB
3. **Rotate secrets** regularly
4. **Enable 2FA** on Vercel and MongoDB Atlas
5. **Monitor logs** for suspicious activity
6. **Keep dependencies updated**: `npm audit fix`

---

## 🚀 Next Steps

1. **Add Custom Domain** (optional)
2. **Setup Email Notifications** for orders
3. **Add Google Analytics**
4. **Setup Error Tracking** (Sentry)
5. **Add More Products**
6. **Launch Marketing Campaign**

---

**Your e-commerce platform is ready to scale! 📈**

