# 🧗 Climbing Gym App - Setup Guide

## 📋 Prerequisites

- Node.js 20+ installed
- A Supabase account (free tier available)
- A Netlify account (free tier available)

---

## 🔧 Step 1: Set Up Supabase Database

### 1.1 Create a Supabase Project
1. Go to [supabase.com](https://supabase.com) and sign in
2. Click "New Project"
3. Fill in:
   - **Project Name**: `climbing-gym-app` (or your choice)
   - **Database Password**: Save this securely
   - **Region**: Choose closest to your users
4. Wait for project creation (~2 minutes)

### 1.2 Run the Database Schema
1. In your Supabase dashboard, go to **SQL Editor** (left sidebar)
2. Click **"New Query"**
3. Copy the entire contents of `supabase-schema.sql` from this project
4. Paste into the SQL editor
5. Click **"Run"** or press `Ctrl+Enter`
6. Verify all tables were created successfully (check the output)

### 1.3 Get Your Supabase Credentials
1. Go to **Settings** → **API** (in Supabase dashboard)
2. Copy these values:
   - **Project URL** (e.g., `https://xxxxx.supabase.co`)
   - **anon/public key** (starts with `eyJ...`)
   - **service_role key** (starts with `eyJ...` - keep this secret!)

### 1.4 Create Storage Buckets (for videos)
1. Go to **Storage** (left sidebar)
2. Click **"New Bucket"**
3. Create bucket named: `attempt-videos`
4. Set to **Public** (so users can view videos)
5. Repeat for `beta-videos` (for official boulder beta videos)

### 1.5 Set Storage Policies
In **Storage** → `attempt-videos` → **Policies**:
```sql
-- Allow authenticated users to upload
CREATE POLICY "Users can upload videos"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'attempt-videos');

-- Allow public to view
CREATE POLICY "Public can view videos"
ON storage.objects FOR SELECT
TO public
USING (bucket_id = 'attempt-videos');
```

---

## 🔐 Step 2: Configure Environment Variables

### 2.1 Local Development (.env file)
Create a `.env` file in the project root:

```bash
cp .env.example .env
```

Edit `.env` with your Supabase credentials:
```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key-here
```

### 2.2 Netlify Deployment
When deploying to Netlify, you'll add these same variables in the Netlify dashboard (see Step 4).

---

## 🚀 Step 3: Test Locally

### 3.1 Install Dependencies
```bash
npm install
```

### 3.2 Start Development Server
```bash
npm run dev
```

### 3.3 Access the App
- **Landing Page**: http://localhost:5174/
- **App**: Click "Launch App" button
- **Test PWA**: Use Chrome's "Install" icon in address bar

---

## ☁️ Step 4: Deploy to Netlify

### Option A: Deploy via Netlify CLI (Recommended)

#### 4.1 Install Netlify CLI
```bash
npm install -g netlify-cli
```

#### 4.2 Login to Netlify
```bash
netlify login
```

#### 4.3 Initialize Netlify Site
```bash
netlify init
```
- Select: **Create & configure a new site**
- Choose your team
- Enter site name (or accept auto-generated)

#### 4.4 Add Environment Variables
```bash
netlify env:set VITE_SUPABASE_URL https://your-project.supabase.co
netlify env:set VITE_SUPABASE_ANON_KEY your-anon-key
netlify env:set SUPABASE_SERVICE_ROLE_KEY your-service-role-key
```

#### 4.5 Deploy
```bash
netlify deploy --prod
```

### Option B: Deploy via Netlify Dashboard

#### 4.1 Push to Git
```bash
git add .
git commit -m "Initial commit"
git push origin main
```

#### 4.2 Connect to Netlify
1. Go to [netlify.com](https://netlify.com)
2. Click **"Add new site"** → **"Import an existing project"**
3. Choose your Git provider (GitHub/GitLab/Bitbucket)
4. Select your repository
5. Configure build settings:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
6. Click **"Deploy site"**

#### 4.3 Add Environment Variables
1. Go to **Site settings** → **Environment variables**
2. Add these variables:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
3. Click **"Redeploy"** to apply changes

---

## 🎯 Step 5: Enable Authentication in Supabase

### 5.1 Configure Auth Providers
1. Go to **Authentication** → **Providers** (in Supabase)
2. **Email Provider** is enabled by default
3. Optionally enable Google/GitHub/etc.

### 5.2 Set up Email Templates (Optional)
1. Go to **Authentication** → **Email Templates**
2. Customize confirmation and password reset emails

### 5.3 Update Site URL
1. Go to **Authentication** → **URL Configuration**
2. Set **Site URL** to your Netlify app URL
3. Add redirect URLs if needed

---

## 🧪 Testing the Full Flow

### As a Gym Owner:
1. Sign up with role="owner"
2. Create a gym
3. Add boulders with grades and beta videos
4. Generate QR codes for each boulder
5. Print QR codes and place next to boulders

### As a User:
1. Sign up with role="user"
2. Scan a QR code (or browse boulders)
3. Watch the beta video
4. Upload your attempt video
5. Wait for owner verification
6. Earn points when verified!

### Verify Leaderboard:
1. Complete multiple boulders
2. Check leaderboard page
3. See your ranking update

---

## 🗑️ Removing Mock Data

The database schema includes sample achievements. To remove ALL mock data later:

Run this in Supabase SQL Editor:
```sql
DELETE FROM user_achievements;
DELETE FROM achievements;
DELETE FROM tournament_participants;
DELETE FROM tournaments;
DELETE FROM completions;
DELETE FROM attempts;
DELETE FROM boulders;
DELETE FROM gyms;
-- Don't delete profiles as they're linked to auth.users
```

---

## 🔒 Security Checklist

- ✅ Row Level Security (RLS) is enabled on all tables
- ✅ Service role key is only used in server-side functions (Netlify Functions)
- ✅ Anon key is safe to use in frontend
- ✅ Storage buckets have appropriate policies
- ✅ Environment variables are not committed to Git

---

## 🛠️ Troubleshooting

### "Supabase credentials not found" warning
- Ensure `.env` file exists and has correct values
- Restart dev server after changing `.env`

### RLS Policy errors
- Check that auth.uid() matches user IDs
- Verify policies in Supabase dashboard

### Video uploads failing
- Ensure storage bucket exists and is public
- Check storage policies allow inserts

### Netlify deployment fails
- Verify environment variables are set in Netlify
- Check build logs for specific errors
- Ensure `netlify.toml` is present

---

## 📱 PWA Installation

### Desktop (Chrome/Edge):
1. Visit your deployed Netlify URL
2. Click install icon in address bar
3. App installs like native software

### Mobile (iOS Safari):
1. Visit your deployed URL
2. Tap Share button
3. Select "Add to Home Screen"

### Mobile (Android Chrome):
1. Visit your deployed URL
2. Tap menu (three dots)
3. Select "Install app"

---

## 🎉 You're Done!

Your climbing gym app is now:
- ✅ Connected to Supabase database
- ✅ Deployed on Netlify
- ✅ Ready for users and owners
- ✅ Fully functional PWA

Next steps:
- Customize branding and colors
- Add real gym data
- Invite beta testers
- Market to local climbing gyms!
