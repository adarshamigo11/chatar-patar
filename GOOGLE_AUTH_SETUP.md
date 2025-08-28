# Google OAuth Authentication Setup Guide

## Problem
Google authentication is not working because the required environment variables are not configured.

## Solution Steps

### 1. Create Environment File
Create a `.env.local` file in your project root directory with the following content:

```bash
# Google OAuth Configuration (Required for Google Login)
GOOGLE_CLIENT_ID=your_actual_google_client_id_here
GOOGLE_CLIENT_SECRET=your_actual_google_client_secret_here

# NextAuth Configuration
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your_random_secret_key_here
```

### 2. Get Google OAuth Credentials

#### Step 1: Go to Google Cloud Console
- Visit: https://console.cloud.google.com/
- Sign in with your Google account

#### Step 2: Create or Select Project
- Create a new project or select an existing one
- Give it a name like "Chatar Patar Web App"

#### Step 3: Enable Google+ API
- Go to "APIs & Services" > "Library"
- Search for "Google+ API" and enable it
- Also enable "Google OAuth2 API" if available

#### Step 4: Create OAuth 2.0 Credentials
- Go to "APIs & Services" > "Credentials"
- Click "Create Credentials" > "OAuth 2.0 Client IDs"
- Choose "Web application" as application type

#### Step 5: Configure OAuth Consent Screen
- Set application name: "Chatar Patar"
- Set user support email
- Set developer contact information
- Add scopes: `email`, `profile`, `openid`

#### Step 6: Set Authorized Redirect URIs
Add these redirect URIs:
```
http://localhost:3000/api/auth/callback/google
http://localhost:3000/auth/callback/google
```

#### Step 7: Get Credentials
- Copy the Client ID and Client Secret
- Paste them in your `.env.local` file

### 3. Generate NextAuth Secret
Generate a random secret for NextAuth:
```bash
# Option 1: Use openssl (if available)
openssl rand -base64 32

# Option 2: Use online generator
# Visit: https://generate-secret.vercel.io/32
```

### 4. Restart Development Server
After creating the `.env.local` file:
```bash
# Stop the current server (Ctrl+C)
# Then restart
npm run dev
# or
pnpm dev
```

### 5. Test Google Login
- Go to your login page
- Click "Continue with Google"
- You should now see the Google OAuth popup
- Sign in with your Google account

## Troubleshooting

### Common Issues:

1. **"Configuration" Error**
   - Check that `.env.local` file exists
   - Verify environment variable names are correct
   - Restart the development server

2. **"Redirect URI Mismatch" Error**
   - Ensure redirect URIs in Google Console match exactly
   - Check for extra spaces or typos

3. **"Invalid Client" Error**
   - Verify Client ID and Secret are correct
   - Check that the OAuth consent screen is configured

4. **"Access Blocked" Error**
   - Add your email to test users in OAuth consent screen
   - Or publish the app (for production use)

### Environment Variables Check:
```bash
# Verify your .env.local file contains:
GOOGLE_CLIENT_ID=123456789-abcdefghijklmnop.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=GOCSPX-abcdefghijklmnopqrstuvwxyz
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your_generated_secret_here
```

## Production Deployment

For production, update the redirect URIs in Google Console:
```
https://yourdomain.com/api/auth/callback/google
https://yourdomain.com/auth/callback/google
```

And update your environment variables:
```bash
NEXTAUTH_URL=https://yourdomain.com
```

## Security Notes

- Never commit `.env.local` to version control
- Keep your Client Secret secure
- Use strong, unique NEXTAUTH_SECRET values
- Regularly rotate your OAuth credentials

## Support

If you still have issues:
1. Check the browser console for errors
2. Check the terminal/server logs
3. Verify all environment variables are set
4. Ensure the development server was restarted after adding environment variables
