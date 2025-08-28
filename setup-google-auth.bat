@echo off
echo ========================================
echo    Google OAuth Setup Helper
echo ========================================
echo.
echo This script will help you set up Google OAuth
echo.
echo Step 1: Open Google Cloud Console
echo Press any key to open https://console.cloud.google.com/
pause >nul
start https://console.cloud.google.com/
echo.
echo Step 2: Create a new project or select existing
echo - Click on project dropdown at the top
echo - Click "New Project" or select existing
echo - Name it "Chatar Patar Web App"
echo.
echo Step 3: Enable APIs
echo - Go to "APIs & Services" > "Library"
echo - Search for "Google+ API" and enable it
echo.
echo Step 4: Create OAuth Credentials
echo - Go to "APIs & Services" > "Credentials"
echo - Click "Create Credentials" > "OAuth 2.0 Client IDs"
echo - Choose "Web application"
echo - Set name: "Chatar Patar Web App"
echo.
echo Step 5: Set Redirect URIs
echo Add these exact URLs:
echo   http://localhost:3000/api/auth/callback/google
echo   http://localhost:3000/auth/callback/google
echo.
echo Step 6: Copy Credentials
echo - Copy Client ID and Client Secret
echo - Press any key to edit .env.local file
pause >nul
echo.
echo Opening .env.local file for editing...
notepad .env.local
echo.
echo Step 7: Replace placeholder values with real credentials
echo - Replace "your_google_client_id_here" with your Client ID
echo - Replace "your_google_client_secret_here" with your Client Secret
echo - Add NEXTAUTH_SECRET (generate at https://generate-secret.vercel.io/32)
echo.
echo Step 8: Restart your development server
echo - Stop current server (Ctrl+C)
echo - Run: npm run dev
echo.
echo Press any key to exit...
pause >nul
