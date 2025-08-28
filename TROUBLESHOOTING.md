# 🔧 Troubleshooting - Blank Admin Dashboard

## 🚨 **Problem: Admin Dashboard Shows Blank Page**

### **Step 1: Check Environment Variables**

Make sure you have created `.env.local` file with:

```bash
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=g495c00LCeFbSu/GRI7m9PfigzABKAB9bd0QlnY8r1c=
DATABASE_URL="file:./dev.db"
NODE_ENV=development
```

### **Step 2: Test Authentication System**

1. **Go to test page:** `http://localhost:3000/test-auth`
2. **Click "Test Admin Login"**
3. **Check if session shows:**
   - Status: "authenticated"
   - Role: "admin"
   - Email: "admin@test.com"

### **Step 3: Check Browser Console**

1. **Open browser console** (F12)
2. **Go to admin login:** `http://localhost:3000/admin/login`
3. **Login with:** `admin@test.com` / `anypassword`
4. **Check console logs** for any errors

### **Step 4: Common Issues & Solutions**

#### **Issue 1: Session Not Loading**
```
Console shows: "Status: loading" forever
```
**Solution:**
- Restart development server: `npm run dev`
- Clear browser cache and cookies
- Check if `.env.local` exists

#### **Issue 2: Role Not Set**
```
Console shows: "Role: undefined"
```
**Solution:**
- Make sure email contains "admin" (e.g., `admin@test.com`)
- Check NextAuth configuration in `app/api/auth/[...nextauth]/route.ts`

#### **Issue 3: Redirect Loop**
```
Page keeps redirecting between login and dashboard
```
**Solution:**
- Clear browser cookies for localhost
- Check middleware configuration in `middleware.ts`

#### **Issue 4: Build Errors**
```
Module not found or other build errors
```
**Solution:**
- Clear Next.js cache: `rm -rf .next`
- Restart server: `npm run dev`

### **Step 5: Debug Steps**

1. **Check if files exist:**
   ```bash
   ls -la .env.local
   ls -la middleware.ts
   ls -la app/api/auth/[...nextauth]/route.ts
   ```

2. **Check server logs:**
   ```bash
   npm run dev
   # Look for any error messages
   ```

3. **Test authentication flow:**
   - Go to `/test-auth`
   - Login with admin credentials
   - Check session status
   - Try accessing `/admin/dashboard`

### **Step 6: Manual Testing**

1. **Clear everything:**
   ```bash
   # Stop server
   # Clear cache
   rm -rf .next
   # Clear browser cookies for localhost
   ```

2. **Restart fresh:**
   ```bash
   npm run dev
   ```

3. **Test step by step:**
   - Visit `/test-auth`
   - Login with `admin@test.com`
   - Check session
   - Visit `/admin/dashboard`

### **Step 7: If Still Not Working**

**Check these files:**

1. **`.env.local`** - Must exist with NEXTAUTH_SECRET
2. **`middleware.ts`** - Should protect admin routes
3. **`app/api/auth/[...nextauth]/route.ts`** - Should have role logic
4. **`types/next-auth.d.ts`** - Should extend session types
5. **`components/auth-provider.tsx`** - Should wrap app with SessionProvider

**Common Debug Commands:**
```bash
# Check if .env.local exists
cat .env.local

# Check if server is running
curl http://localhost:3000/api/auth/providers

# Check build
npm run build
```

### **Step 8: Emergency Fix**

If nothing works, try this minimal setup:

1. **Delete `.env.local` and recreate:**
   ```bash
   rm .env.local
   echo "NEXTAUTH_URL=http://localhost:3000" > .env.local
   echo "NEXTAUTH_SECRET=g495c00LCeFbSu/GRI7m9PfigzABKAB9bd0QlnY8r1c=" >> .env.local
   ```

2. **Restart everything:**
   ```bash
   npm run dev
   ```

3. **Test with fresh browser session**

## 📞 **Need More Help?**

If you're still having issues, please share:

1. **Browser console errors** (F12 → Console)
2. **Terminal output** when running `npm run dev`
3. **Content of `.env.local`** (without the secret)
4. **What you see on `/test-auth` page**

## 🎯 **Expected Behavior**

After fixing, you should see:

1. **Admin Login:** `http://localhost:3000/admin/login`
   - Login with `admin@test.com` / `anypassword`
   - Should redirect to dashboard

2. **Admin Dashboard:** `http://localhost:3000/admin/dashboard`
   - Should show full dashboard with stats and posts
   - Should show "Welcome, admin" message

3. **Test Page:** `http://localhost:3000/test-auth`
   - Should show session status
   - Should show role as "admin"
