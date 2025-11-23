# 🚀 Deploy Dzire ReMart in 10 Minutes

## ✅ What You Need

1. **GitHub account** → https://github.com/signup
2. **Vercel account** → https://vercel.com/signup (use GitHub to sign up)
3. **MongoDB Atlas account** → https://www.mongodb.com/cloud/atlas/register

---

## 📋 Quick Steps

### STEP 1: Setup MongoDB Atlas (5 minutes)

1. Go to https://www.mongodb.com/cloud/atlas/register
2. Sign up (free)
3. Create **Free Cluster** (M0)
   - Provider: AWS
   - Region: Mumbai (or closest to you)
   - Click "Create"
4. **Database Access** → Add User:
   - Username: `dzire_admin`
   - Password: (generate and SAVE IT!)
   - Role: "Read and write to any database"
5. **Network Access** → Add IP:
   - Click "Allow Access from Anywhere" (0.0.0.0/0)
6. **Get Connection String**:
   - Click "Connect" → "Connect your application"
   - Copy the string
   - Replace `<password>` with your actual password
   - Add database name at the end:
   ```
   mongodb+srv://dzire_admin:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/dzire-remart?retryWrites=true&w=majority
   ```
   - **SAVE THIS!**

---

### STEP 2: Push to GitHub (2 minutes)

```bash
# In Mac Terminal
cd /Users/abhisheksingh/ecom

# Initialize Git
git init
git add .
git commit -m "Initial commit - Dzire ReMart"

# Create repo on GitHub: https://github.com/new
# Name it: dzire-remart

# Push code (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/dzire-remart.git
git branch -M main
git push -u origin main
```

---

### STEP 3: Deploy to Vercel (3 minutes)

1. Go to https://vercel.com/signup
2. **Sign up with GitHub**
3. Click **"Add New Project"**
4. **Import** your `dzire-remart` repository
5. **Configure**:
   - Framework: Next.js ✅ (auto-detected)
   - Root Directory: `./`
   - Build Command: `npm run build`
6. **Add Environment Variables**:

```
MONGODB_URI=mongodb+srv://dzire_admin:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/dzire-remart?retryWrites=true&w=majority

NEXTAUTH_SECRET=<run this command to generate: openssl rand -base64 32>

NEXTAUTH_URL=https://your-project-name.vercel.app

RAZORPAY_KEY_ID=rzp_test_your_key_id

RAZORPAY_KEY_SECRET=your_razorpay_secret
```

7. Click **"Deploy"**
8. Wait 2-3 minutes ⏳

---

### STEP 4: Update NEXTAUTH_URL

After deployment:
1. Copy your Vercel URL (e.g., `https://dzire-remart-xyz.vercel.app`)
2. Go to **Settings** → **Environment Variables**
3. Edit `NEXTAUTH_URL` to your actual URL
4. **Redeploy**: Go to **Deployments** → Click "..." → "Redeploy"

---

### STEP 5: Seed Database

Visit in browser:
```
https://your-app-name.vercel.app/api/seed
```

You should see:
```json
{"success": true, "message": "Database seeded successfully!", "productsCount": 18}
```

---

## 🎉 Done! Your App is Live!

Open: `https://your-app-name.vercel.app`

---

## 🔑 Generate NEXTAUTH_SECRET

In Mac Terminal:
```bash
openssl rand -base64 32
```

Copy the output and use it for `NEXTAUTH_SECRET`

---

## 🐛 Troubleshooting

### Build Failed?
```bash
# Make sure dependencies are installed locally first
npm install
git add package.json package-lock.json
git commit -m "Update dependencies"
git push
```

### Database Connection Failed?
- Check MongoDB Atlas Network Access allows 0.0.0.0/0
- Verify username and password in connection string
- Make sure connection string has database name: `/dzire-remart?`

### NextAuth Error?
- Make sure `NEXTAUTH_URL` matches your exact Vercel URL
- Regenerate `NEXTAUTH_SECRET`
- Redeploy

---

## 📊 Cost: $0/month (Free Forever)

- ✅ Vercel Hosting: Free
- ✅ MongoDB Atlas: Free (512MB)
- ✅ SSL Certificate: Free
- ✅ Custom Domain: Free (optional)

---

## 🚀 Automatic Deployments

Every time you push to GitHub:
```bash
git add .
git commit -m "Update"
git push
```

Vercel will automatically redeploy! 🎉

---

## 📝 Next Steps

1. **Test your live site**
2. **Add custom domain** (optional)
3. **Share your URL** with friends
4. **Add more products**
5. **Launch! 🚀**

---

## 🔗 Useful Links

- **Vercel Dashboard**: https://vercel.com/dashboard
- **MongoDB Atlas**: https://cloud.mongodb.com
- **Deployment Logs**: https://vercel.com/your-project/deployments

---

**Your Dzire ReMart is now accessible worldwide! 🌍**

