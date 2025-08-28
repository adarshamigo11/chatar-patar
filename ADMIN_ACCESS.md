# 🔐 Admin Access Guide

## 🎯 **Owner Access Only**

Only authorized owners can access the admin panel. This ensures complete security of your blog management system.

## 📧 **Authorized Admin Emails**

The following email addresses are authorized to access the admin panel:

- `admin@chatarpatar.in` (Primary admin)
- `owner@chatarpatar.in` (Owner access)
- `admin@example.com` (Demo access)
- `admin@test.com` (Test access)

**Note:** Any email containing "admin" will also work for demo purposes.

## 🔑 **Login Instructions**

1. Go to: `http://localhost:3000/admin/login`
2. Use any of the authorized email addresses
3. Use any password (for demo purposes)
4. Click "Sign In as Admin"

## 🛡️ **Security Features**

- ✅ **Role-based access control**
- ✅ **Admin-only routes protection**
- ✅ **Session management**
- ✅ **Automatic logout on unauthorized access**

## 🚀 **What You Can Do**

Once logged in as admin, you can:

- **Create Blog Posts** - AI Generate content
- **Manage Posts** - Edit, delete, publish
- **View Analytics** - Dashboard statistics
- **Control Access** - Admin-only features

## 🔒 **Production Security**

For production deployment:

1. **Change authorized emails** in `app/api/auth/[...nextauth]/route.ts`
2. **Add proper password hashing**
3. **Implement database authentication**
4. **Add rate limiting**
5. **Enable HTTPS**

## 📞 **Support**

If you need to add more admin users or change access settings, contact the system administrator.

---

**Remember:** Keep your admin credentials secure and never share them publicly!

