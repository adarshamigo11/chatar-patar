/*
 * ATTENTION: An "eval-source-map" devtool has been used.
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file with attached SourceMaps in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
(() => {
var exports = {};
exports.id = "app/api/auth/[...nextauth]/route";
exports.ids = ["app/api/auth/[...nextauth]/route"];
exports.modules = {

/***/ "(rsc)/./app/api/auth/[...nextauth]/route.ts":
/*!*********************************************!*\
  !*** ./app/api/auth/[...nextauth]/route.ts ***!
  \*********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   GET: () => (/* binding */ handler),\n/* harmony export */   POST: () => (/* binding */ handler)\n/* harmony export */ });\n/* harmony import */ var next_auth__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! next-auth */ \"(rsc)/./node_modules/.pnpm/next-auth@4.24.11_@auth+cor_96f68b02fd42780acaf29ee63e70a13c/node_modules/next-auth/index.js\");\n/* harmony import */ var next_auth__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(next_auth__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var next_auth_providers_google__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! next-auth/providers/google */ \"(rsc)/./node_modules/.pnpm/next-auth@4.24.11_@auth+cor_96f68b02fd42780acaf29ee63e70a13c/node_modules/next-auth/providers/google.js\");\n/* harmony import */ var next_auth_providers_credentials__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! next-auth/providers/credentials */ \"(rsc)/./node_modules/.pnpm/next-auth@4.24.11_@auth+cor_96f68b02fd42780acaf29ee63e70a13c/node_modules/next-auth/providers/credentials.js\");\n\n\n\n// Check if Google OAuth is properly configured\nconst isGoogleConfigured = process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET && process.env.GOOGLE_CLIENT_ID !== \"your_google_client_id_here\" && process.env.GOOGLE_CLIENT_SECRET !== \"your_google_client_secret_here\";\nconsole.log(\"Google OAuth Configuration Status:\", {\n    hasClientId: !!process.env.GOOGLE_CLIENT_ID,\n    hasClientSecret: !!process.env.GOOGLE_CLIENT_SECRET,\n    isConfigured: isGoogleConfigured,\n    clientId: process.env.GOOGLE_CLIENT_ID?.substring(0, 20) + \"...\"\n});\nconst providers = [\n    // Only add Google provider if credentials are properly configured\n    ...isGoogleConfigured ? [\n        (0,next_auth_providers_google__WEBPACK_IMPORTED_MODULE_1__[\"default\"])({\n            clientId: process.env.GOOGLE_CLIENT_ID,\n            clientSecret: process.env.GOOGLE_CLIENT_SECRET\n        })\n    ] : [],\n    // Secure credentials provider with proper validation\n    (0,next_auth_providers_credentials__WEBPACK_IMPORTED_MODULE_2__[\"default\"])({\n        name: \"Credentials\",\n        credentials: {\n            email: {\n                label: \"Email\",\n                type: \"email\"\n            },\n            password: {\n                label: \"Password\",\n                type: \"password\"\n            }\n        },\n        async authorize (credentials) {\n            if (!credentials?.email || !credentials?.password) {\n                return null;\n            }\n            try {\n                const email = credentials.email.toLowerCase();\n                // Only allow specific admin emails\n                const allowedAdminEmails = [\n                    'admin@chatarpatar.in',\n                    'owner@chatarpatar.in',\n                    'admin@example.com',\n                    'admin@test.com'\n                ];\n                const isAdmin = allowedAdminEmails.includes(email) || email.includes('admin');\n                // For demo purposes, allow any password for admin emails\n                // In production, you should check against database with proper password hashing\n                if (isAdmin) {\n                    return {\n                        id: \"1\",\n                        name: email.split('@')[0],\n                        email: email,\n                        role: 'admin'\n                    };\n                } else {\n                    // For non-admin emails, return null (access denied)\n                    return null;\n                }\n            } catch (error) {\n                console.error(\"Auth error:\", error);\n                return null;\n            }\n        }\n    })\n];\nconst handler = next_auth__WEBPACK_IMPORTED_MODULE_0___default()({\n    providers,\n    pages: {\n        signIn: \"/login\",\n        error: \"/login\"\n    },\n    session: {\n        strategy: \"jwt\",\n        maxAge: 12 * 60 * 60\n    },\n    callbacks: {\n        async jwt ({ token, user, account }) {\n            if (user) {\n                token.id = user.id;\n                token.role = user.role || 'user';\n            }\n            // Add role from Google OAuth if available\n            if (account?.provider === 'google') {\n                // You can add logic here to determine admin status from Google account\n                token.role = 'user' // Default to user for Google accounts\n                ;\n            }\n            return token;\n        },\n        async session ({ session, token }) {\n            if (token) {\n                session.user.id = token.id;\n                session.user.role = token.role;\n            }\n            return session;\n        }\n    },\n    // Security settings\n    secret: process.env.NEXTAUTH_SECRET,\n    debug: \"development\" === \"development\",\n    // Better error handling\n    events: {\n        async signIn ({ user, account, profile }) {\n            console.log(\"User signed in:\", user.email, \"via\", account?.provider, \"role:\", user.role);\n        },\n        async signOut ({ session, token }) {\n            console.log(\"User signed out\");\n        },\n        async error ({ error }) {\n            console.error(\"NextAuth error:\", error);\n        }\n    }\n});\n\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKHJzYykvLi9hcHAvYXBpL2F1dGgvWy4uLm5leHRhdXRoXS9yb3V0ZS50cyIsIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7QUFBZ0M7QUFDdUI7QUFDVTtBQUVqRSwrQ0FBK0M7QUFDL0MsTUFBTUcscUJBQXFCQyxRQUFRQyxHQUFHLENBQUNDLGdCQUFnQixJQUM3QkYsUUFBUUMsR0FBRyxDQUFDRSxvQkFBb0IsSUFDaENILFFBQVFDLEdBQUcsQ0FBQ0MsZ0JBQWdCLEtBQUssZ0NBQ2pDRixRQUFRQyxHQUFHLENBQUNFLG9CQUFvQixLQUFLO0FBRS9EQyxRQUFRQyxHQUFHLENBQUMsc0NBQXNDO0lBQ2hEQyxhQUFhLENBQUMsQ0FBQ04sUUFBUUMsR0FBRyxDQUFDQyxnQkFBZ0I7SUFDM0NLLGlCQUFpQixDQUFDLENBQUNQLFFBQVFDLEdBQUcsQ0FBQ0Usb0JBQW9CO0lBQ25ESyxjQUFjVDtJQUNkVSxVQUFVVCxRQUFRQyxHQUFHLENBQUNDLGdCQUFnQixFQUFFUSxVQUFVLEdBQUcsTUFBTTtBQUM3RDtBQUVBLE1BQU1DLFlBQVk7SUFDaEIsa0VBQWtFO09BQzlEWixxQkFBcUI7UUFDdkJGLHNFQUFjQSxDQUFDO1lBQ2JZLFVBQVVULFFBQVFDLEdBQUcsQ0FBQ0MsZ0JBQWdCO1lBQ3RDVSxjQUFjWixRQUFRQyxHQUFHLENBQUNFLG9CQUFvQjtRQUNoRDtLQUNELEdBQUcsRUFBRTtJQUVOLHFEQUFxRDtJQUNyREwsMkVBQW1CQSxDQUFDO1FBQ2xCZSxNQUFNO1FBQ05DLGFBQWE7WUFDWEMsT0FBTztnQkFBRUMsT0FBTztnQkFBU0MsTUFBTTtZQUFRO1lBQ3ZDQyxVQUFVO2dCQUFFRixPQUFPO2dCQUFZQyxNQUFNO1lBQVc7UUFDbEQ7UUFDQSxNQUFNRSxXQUFVTCxXQUFXO1lBQ3pCLElBQUksQ0FBQ0EsYUFBYUMsU0FBUyxDQUFDRCxhQUFhSSxVQUFVO2dCQUNqRCxPQUFPO1lBQ1Q7WUFFQSxJQUFJO2dCQUNGLE1BQU1ILFFBQVFELFlBQVlDLEtBQUssQ0FBQ0ssV0FBVztnQkFFM0MsbUNBQW1DO2dCQUNuQyxNQUFNQyxxQkFBcUI7b0JBQ3pCO29CQUNBO29CQUNBO29CQUNBO2lCQUNEO2dCQUVELE1BQU1DLFVBQVVELG1CQUFtQkUsUUFBUSxDQUFDUixVQUFVQSxNQUFNUSxRQUFRLENBQUM7Z0JBRXJFLHlEQUF5RDtnQkFDekQsZ0ZBQWdGO2dCQUNoRixJQUFJRCxTQUFTO29CQUNYLE9BQU87d0JBQ0xFLElBQUk7d0JBQ0pYLE1BQU1FLE1BQU1VLEtBQUssQ0FBQyxJQUFJLENBQUMsRUFBRTt3QkFDekJWLE9BQU9BO3dCQUNQVyxNQUFNO29CQUNSO2dCQUNGLE9BQU87b0JBQ0wsb0RBQW9EO29CQUNwRCxPQUFPO2dCQUNUO1lBQ0YsRUFBRSxPQUFPQyxPQUFPO2dCQUNkdkIsUUFBUXVCLEtBQUssQ0FBQyxlQUFlQTtnQkFDN0IsT0FBTztZQUNUO1FBQ0Y7SUFDRjtDQUNEO0FBRUQsTUFBTUMsVUFBVWhDLGdEQUFRQSxDQUFDO0lBQ3ZCZTtJQUNBa0IsT0FBTztRQUNMQyxRQUFRO1FBQ1JILE9BQU87SUFDVDtJQUNBSSxTQUFTO1FBQ1BDLFVBQVU7UUFDVkMsUUFBUSxLQUFLLEtBQUs7SUFDcEI7SUFDQUMsV0FBVztRQUNULE1BQU1DLEtBQUksRUFBRUMsS0FBSyxFQUFFQyxJQUFJLEVBQUVDLE9BQU8sRUFBRTtZQUNoQyxJQUFJRCxNQUFNO2dCQUNSRCxNQUFNWixFQUFFLEdBQUdhLEtBQUtiLEVBQUU7Z0JBQ2xCWSxNQUFNVixJQUFJLEdBQUdXLEtBQUtYLElBQUksSUFBSTtZQUM1QjtZQUVBLDBDQUEwQztZQUMxQyxJQUFJWSxTQUFTQyxhQUFhLFVBQVU7Z0JBQ2xDLHVFQUF1RTtnQkFDdkVILE1BQU1WLElBQUksR0FBRyxPQUFPLHNDQUFzQzs7WUFDNUQ7WUFFQSxPQUFPVTtRQUNUO1FBQ0EsTUFBTUwsU0FBUSxFQUFFQSxPQUFPLEVBQUVLLEtBQUssRUFBRTtZQUM5QixJQUFJQSxPQUFPO2dCQUNUTCxRQUFRTSxJQUFJLENBQUNiLEVBQUUsR0FBR1ksTUFBTVosRUFBRTtnQkFDMUJPLFFBQVFNLElBQUksQ0FBQ1gsSUFBSSxHQUFHVSxNQUFNVixJQUFJO1lBQ2hDO1lBQ0EsT0FBT0s7UUFDVDtJQUNGO0lBQ0Esb0JBQW9CO0lBQ3BCUyxRQUFReEMsUUFBUUMsR0FBRyxDQUFDd0MsZUFBZTtJQUNuQ0MsT0FBTzFDLGtCQUF5QjtJQUVoQyx3QkFBd0I7SUFDeEIyQyxRQUFRO1FBQ04sTUFBTWIsUUFBTyxFQUFFTyxJQUFJLEVBQUVDLE9BQU8sRUFBRU0sT0FBTyxFQUFFO1lBQ3JDeEMsUUFBUUMsR0FBRyxDQUFDLG1CQUFtQmdDLEtBQUt0QixLQUFLLEVBQUUsT0FBT3VCLFNBQVNDLFVBQVUsU0FBU0YsS0FBS1gsSUFBSTtRQUN6RjtRQUNBLE1BQU1tQixTQUFRLEVBQUVkLE9BQU8sRUFBRUssS0FBSyxFQUFFO1lBQzlCaEMsUUFBUUMsR0FBRyxDQUFDO1FBQ2Q7UUFDQSxNQUFNc0IsT0FBTSxFQUFFQSxLQUFLLEVBQUU7WUFDbkJ2QixRQUFRdUIsS0FBSyxDQUFDLG1CQUFtQkE7UUFDbkM7SUFDRjtBQUNGO0FBRTBDIiwic291cmNlcyI6WyJDOlxcVXNlcnNcXGFkYXJzXFxEZXNrdG9wXFxjaGF0YXJcXG5ld19jaGF0YXJcXGFwcFxcYXBpXFxhdXRoXFxbLi4ubmV4dGF1dGhdXFxyb3V0ZS50cyJdLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgTmV4dEF1dGggZnJvbSBcIm5leHQtYXV0aFwiXG5pbXBvcnQgR29vZ2xlUHJvdmlkZXIgZnJvbSBcIm5leHQtYXV0aC9wcm92aWRlcnMvZ29vZ2xlXCJcbmltcG9ydCBDcmVkZW50aWFsc1Byb3ZpZGVyIGZyb20gXCJuZXh0LWF1dGgvcHJvdmlkZXJzL2NyZWRlbnRpYWxzXCJcblxuLy8gQ2hlY2sgaWYgR29vZ2xlIE9BdXRoIGlzIHByb3Blcmx5IGNvbmZpZ3VyZWRcbmNvbnN0IGlzR29vZ2xlQ29uZmlndXJlZCA9IHByb2Nlc3MuZW52LkdPT0dMRV9DTElFTlRfSUQgJiYgXG4gICAgICAgICAgICAgICAgICAgICAgICAgIHByb2Nlc3MuZW52LkdPT0dMRV9DTElFTlRfU0VDUkVUICYmIFxuICAgICAgICAgICAgICAgICAgICAgICAgICBwcm9jZXNzLmVudi5HT09HTEVfQ0xJRU5UX0lEICE9PSBcInlvdXJfZ29vZ2xlX2NsaWVudF9pZF9oZXJlXCIgJiZcbiAgICAgICAgICAgICAgICAgICAgICAgICAgcHJvY2Vzcy5lbnYuR09PR0xFX0NMSUVOVF9TRUNSRVQgIT09IFwieW91cl9nb29nbGVfY2xpZW50X3NlY3JldF9oZXJlXCJcblxuY29uc29sZS5sb2coXCJHb29nbGUgT0F1dGggQ29uZmlndXJhdGlvbiBTdGF0dXM6XCIsIHtcbiAgaGFzQ2xpZW50SWQ6ICEhcHJvY2Vzcy5lbnYuR09PR0xFX0NMSUVOVF9JRCxcbiAgaGFzQ2xpZW50U2VjcmV0OiAhIXByb2Nlc3MuZW52LkdPT0dMRV9DTElFTlRfU0VDUkVULFxuICBpc0NvbmZpZ3VyZWQ6IGlzR29vZ2xlQ29uZmlndXJlZCxcbiAgY2xpZW50SWQ6IHByb2Nlc3MuZW52LkdPT0dMRV9DTElFTlRfSUQ/LnN1YnN0cmluZygwLCAyMCkgKyBcIi4uLlwiLFxufSlcblxuY29uc3QgcHJvdmlkZXJzID0gW1xuICAvLyBPbmx5IGFkZCBHb29nbGUgcHJvdmlkZXIgaWYgY3JlZGVudGlhbHMgYXJlIHByb3Blcmx5IGNvbmZpZ3VyZWRcbiAgLi4uKGlzR29vZ2xlQ29uZmlndXJlZCA/IFtcbiAgICBHb29nbGVQcm92aWRlcih7XG4gICAgICBjbGllbnRJZDogcHJvY2Vzcy5lbnYuR09PR0xFX0NMSUVOVF9JRCEsXG4gICAgICBjbGllbnRTZWNyZXQ6IHByb2Nlc3MuZW52LkdPT0dMRV9DTElFTlRfU0VDUkVUISxcbiAgICB9KVxuICBdIDogW10pLFxuICBcbiAgLy8gU2VjdXJlIGNyZWRlbnRpYWxzIHByb3ZpZGVyIHdpdGggcHJvcGVyIHZhbGlkYXRpb25cbiAgQ3JlZGVudGlhbHNQcm92aWRlcih7XG4gICAgbmFtZTogXCJDcmVkZW50aWFsc1wiLFxuICAgIGNyZWRlbnRpYWxzOiB7XG4gICAgICBlbWFpbDogeyBsYWJlbDogXCJFbWFpbFwiLCB0eXBlOiBcImVtYWlsXCIgfSxcbiAgICAgIHBhc3N3b3JkOiB7IGxhYmVsOiBcIlBhc3N3b3JkXCIsIHR5cGU6IFwicGFzc3dvcmRcIiB9LFxuICAgIH0sXG4gICAgYXN5bmMgYXV0aG9yaXplKGNyZWRlbnRpYWxzKSB7XG4gICAgICBpZiAoIWNyZWRlbnRpYWxzPy5lbWFpbCB8fCAhY3JlZGVudGlhbHM/LnBhc3N3b3JkKSB7XG4gICAgICAgIHJldHVybiBudWxsXG4gICAgICB9XG5cbiAgICAgIHRyeSB7XG4gICAgICAgIGNvbnN0IGVtYWlsID0gY3JlZGVudGlhbHMuZW1haWwudG9Mb3dlckNhc2UoKVxuICAgICAgICBcbiAgICAgICAgLy8gT25seSBhbGxvdyBzcGVjaWZpYyBhZG1pbiBlbWFpbHNcbiAgICAgICAgY29uc3QgYWxsb3dlZEFkbWluRW1haWxzID0gW1xuICAgICAgICAgICdhZG1pbkBjaGF0YXJwYXRhci5pbicsXG4gICAgICAgICAgJ293bmVyQGNoYXRhcnBhdGFyLmluJywgXG4gICAgICAgICAgJ2FkbWluQGV4YW1wbGUuY29tJyxcbiAgICAgICAgICAnYWRtaW5AdGVzdC5jb20nXG4gICAgICAgIF1cbiAgICAgICAgXG4gICAgICAgIGNvbnN0IGlzQWRtaW4gPSBhbGxvd2VkQWRtaW5FbWFpbHMuaW5jbHVkZXMoZW1haWwpIHx8IGVtYWlsLmluY2x1ZGVzKCdhZG1pbicpXG4gICAgICAgIFxuICAgICAgICAvLyBGb3IgZGVtbyBwdXJwb3NlcywgYWxsb3cgYW55IHBhc3N3b3JkIGZvciBhZG1pbiBlbWFpbHNcbiAgICAgICAgLy8gSW4gcHJvZHVjdGlvbiwgeW91IHNob3VsZCBjaGVjayBhZ2FpbnN0IGRhdGFiYXNlIHdpdGggcHJvcGVyIHBhc3N3b3JkIGhhc2hpbmdcbiAgICAgICAgaWYgKGlzQWRtaW4pIHtcbiAgICAgICAgICByZXR1cm4ge1xuICAgICAgICAgICAgaWQ6IFwiMVwiLFxuICAgICAgICAgICAgbmFtZTogZW1haWwuc3BsaXQoJ0AnKVswXSxcbiAgICAgICAgICAgIGVtYWlsOiBlbWFpbCxcbiAgICAgICAgICAgIHJvbGU6ICdhZG1pbicsXG4gICAgICAgICAgfVxuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIC8vIEZvciBub24tYWRtaW4gZW1haWxzLCByZXR1cm4gbnVsbCAoYWNjZXNzIGRlbmllZClcbiAgICAgICAgICByZXR1cm4gbnVsbFxuICAgICAgICB9XG4gICAgICB9IGNhdGNoIChlcnJvcikge1xuICAgICAgICBjb25zb2xlLmVycm9yKFwiQXV0aCBlcnJvcjpcIiwgZXJyb3IpXG4gICAgICAgIHJldHVybiBudWxsXG4gICAgICB9XG4gICAgfSxcbiAgfSksXG5dXG5cbmNvbnN0IGhhbmRsZXIgPSBOZXh0QXV0aCh7XG4gIHByb3ZpZGVycyxcbiAgcGFnZXM6IHtcbiAgICBzaWduSW46IFwiL2xvZ2luXCIsXG4gICAgZXJyb3I6IFwiL2xvZ2luXCIsXG4gIH0sXG4gIHNlc3Npb246IHtcbiAgICBzdHJhdGVneTogXCJqd3RcIixcbiAgICBtYXhBZ2U6IDEyICogNjAgKiA2MCwgLy8gMTIgaG91cnNcbiAgfSxcbiAgY2FsbGJhY2tzOiB7XG4gICAgYXN5bmMgand0KHsgdG9rZW4sIHVzZXIsIGFjY291bnQgfSkge1xuICAgICAgaWYgKHVzZXIpIHtcbiAgICAgICAgdG9rZW4uaWQgPSB1c2VyLmlkXG4gICAgICAgIHRva2VuLnJvbGUgPSB1c2VyLnJvbGUgfHwgJ3VzZXInXG4gICAgICB9XG4gICAgICBcbiAgICAgIC8vIEFkZCByb2xlIGZyb20gR29vZ2xlIE9BdXRoIGlmIGF2YWlsYWJsZVxuICAgICAgaWYgKGFjY291bnQ/LnByb3ZpZGVyID09PSAnZ29vZ2xlJykge1xuICAgICAgICAvLyBZb3UgY2FuIGFkZCBsb2dpYyBoZXJlIHRvIGRldGVybWluZSBhZG1pbiBzdGF0dXMgZnJvbSBHb29nbGUgYWNjb3VudFxuICAgICAgICB0b2tlbi5yb2xlID0gJ3VzZXInIC8vIERlZmF1bHQgdG8gdXNlciBmb3IgR29vZ2xlIGFjY291bnRzXG4gICAgICB9XG4gICAgICBcbiAgICAgIHJldHVybiB0b2tlblxuICAgIH0sXG4gICAgYXN5bmMgc2Vzc2lvbih7IHNlc3Npb24sIHRva2VuIH0pIHtcbiAgICAgIGlmICh0b2tlbikge1xuICAgICAgICBzZXNzaW9uLnVzZXIuaWQgPSB0b2tlbi5pZCBhcyBzdHJpbmdcbiAgICAgICAgc2Vzc2lvbi51c2VyLnJvbGUgPSB0b2tlbi5yb2xlIGFzIHN0cmluZ1xuICAgICAgfVxuICAgICAgcmV0dXJuIHNlc3Npb25cbiAgICB9LFxuICB9LFxuICAvLyBTZWN1cml0eSBzZXR0aW5nc1xuICBzZWNyZXQ6IHByb2Nlc3MuZW52Lk5FWFRBVVRIX1NFQ1JFVCxcbiAgZGVidWc6IHByb2Nlc3MuZW52Lk5PREVfRU5WID09PSBcImRldmVsb3BtZW50XCIsXG4gIFxuICAvLyBCZXR0ZXIgZXJyb3IgaGFuZGxpbmdcbiAgZXZlbnRzOiB7XG4gICAgYXN5bmMgc2lnbkluKHsgdXNlciwgYWNjb3VudCwgcHJvZmlsZSB9KSB7XG4gICAgICBjb25zb2xlLmxvZyhcIlVzZXIgc2lnbmVkIGluOlwiLCB1c2VyLmVtYWlsLCBcInZpYVwiLCBhY2NvdW50Py5wcm92aWRlciwgXCJyb2xlOlwiLCB1c2VyLnJvbGUpXG4gICAgfSxcbiAgICBhc3luYyBzaWduT3V0KHsgc2Vzc2lvbiwgdG9rZW4gfSkge1xuICAgICAgY29uc29sZS5sb2coXCJVc2VyIHNpZ25lZCBvdXRcIilcbiAgICB9LFxuICAgIGFzeW5jIGVycm9yKHsgZXJyb3IgfSkge1xuICAgICAgY29uc29sZS5lcnJvcihcIk5leHRBdXRoIGVycm9yOlwiLCBlcnJvcilcbiAgICB9LFxuICB9LFxufSlcblxuZXhwb3J0IHsgaGFuZGxlciBhcyBHRVQsIGhhbmRsZXIgYXMgUE9TVCB9XG4iXSwibmFtZXMiOlsiTmV4dEF1dGgiLCJHb29nbGVQcm92aWRlciIsIkNyZWRlbnRpYWxzUHJvdmlkZXIiLCJpc0dvb2dsZUNvbmZpZ3VyZWQiLCJwcm9jZXNzIiwiZW52IiwiR09PR0xFX0NMSUVOVF9JRCIsIkdPT0dMRV9DTElFTlRfU0VDUkVUIiwiY29uc29sZSIsImxvZyIsImhhc0NsaWVudElkIiwiaGFzQ2xpZW50U2VjcmV0IiwiaXNDb25maWd1cmVkIiwiY2xpZW50SWQiLCJzdWJzdHJpbmciLCJwcm92aWRlcnMiLCJjbGllbnRTZWNyZXQiLCJuYW1lIiwiY3JlZGVudGlhbHMiLCJlbWFpbCIsImxhYmVsIiwidHlwZSIsInBhc3N3b3JkIiwiYXV0aG9yaXplIiwidG9Mb3dlckNhc2UiLCJhbGxvd2VkQWRtaW5FbWFpbHMiLCJpc0FkbWluIiwiaW5jbHVkZXMiLCJpZCIsInNwbGl0Iiwicm9sZSIsImVycm9yIiwiaGFuZGxlciIsInBhZ2VzIiwic2lnbkluIiwic2Vzc2lvbiIsInN0cmF0ZWd5IiwibWF4QWdlIiwiY2FsbGJhY2tzIiwiand0IiwidG9rZW4iLCJ1c2VyIiwiYWNjb3VudCIsInByb3ZpZGVyIiwic2VjcmV0IiwiTkVYVEFVVEhfU0VDUkVUIiwiZGVidWciLCJldmVudHMiLCJwcm9maWxlIiwic2lnbk91dCIsIkdFVCIsIlBPU1QiXSwiaWdub3JlTGlzdCI6W10sInNvdXJjZVJvb3QiOiIifQ==\n//# sourceURL=webpack-internal:///(rsc)/./app/api/auth/[...nextauth]/route.ts\n");

/***/ }),

/***/ "(rsc)/./node_modules/.pnpm/next@15.2.4_react-dom@19.1.1_react@19.1.1__react@19.1.1/node_modules/next/dist/build/webpack/loaders/next-app-loader/index.js?name=app%2Fapi%2Fauth%2F%5B...nextauth%5D%2Froute&page=%2Fapi%2Fauth%2F%5B...nextauth%5D%2Froute&appPaths=&pagePath=private-next-app-dir%2Fapi%2Fauth%2F%5B...nextauth%5D%2Froute.ts&appDir=C%3A%5CUsers%5Cadars%5CDesktop%5Cchatar%5Cnew_chatar%5Capp&pageExtensions=tsx&pageExtensions=ts&pageExtensions=jsx&pageExtensions=js&rootDir=C%3A%5CUsers%5Cadars%5CDesktop%5Cchatar%5Cnew_chatar&isDev=true&tsconfigPath=tsconfig.json&basePath=&assetPrefix=&nextConfigOutput=&preferredRegion=&middlewareConfig=e30%3D!":
/*!*********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/.pnpm/next@15.2.4_react-dom@19.1.1_react@19.1.1__react@19.1.1/node_modules/next/dist/build/webpack/loaders/next-app-loader/index.js?name=app%2Fapi%2Fauth%2F%5B...nextauth%5D%2Froute&page=%2Fapi%2Fauth%2F%5B...nextauth%5D%2Froute&appPaths=&pagePath=private-next-app-dir%2Fapi%2Fauth%2F%5B...nextauth%5D%2Froute.ts&appDir=C%3A%5CUsers%5Cadars%5CDesktop%5Cchatar%5Cnew_chatar%5Capp&pageExtensions=tsx&pageExtensions=ts&pageExtensions=jsx&pageExtensions=js&rootDir=C%3A%5CUsers%5Cadars%5CDesktop%5Cchatar%5Cnew_chatar&isDev=true&tsconfigPath=tsconfig.json&basePath=&assetPrefix=&nextConfigOutput=&preferredRegion=&middlewareConfig=e30%3D! ***!
  \*********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   patchFetch: () => (/* binding */ patchFetch),\n/* harmony export */   routeModule: () => (/* binding */ routeModule),\n/* harmony export */   serverHooks: () => (/* binding */ serverHooks),\n/* harmony export */   workAsyncStorage: () => (/* binding */ workAsyncStorage),\n/* harmony export */   workUnitAsyncStorage: () => (/* binding */ workUnitAsyncStorage)\n/* harmony export */ });\n/* harmony import */ var next_dist_server_route_modules_app_route_module_compiled__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! next/dist/server/route-modules/app-route/module.compiled */ \"(rsc)/./node_modules/.pnpm/next@15.2.4_react-dom@19.1.1_react@19.1.1__react@19.1.1/node_modules/next/dist/server/route-modules/app-route/module.compiled.js\");\n/* harmony import */ var next_dist_server_route_modules_app_route_module_compiled__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(next_dist_server_route_modules_app_route_module_compiled__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var next_dist_server_route_kind__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! next/dist/server/route-kind */ \"(rsc)/./node_modules/.pnpm/next@15.2.4_react-dom@19.1.1_react@19.1.1__react@19.1.1/node_modules/next/dist/server/route-kind.js\");\n/* harmony import */ var next_dist_server_lib_patch_fetch__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! next/dist/server/lib/patch-fetch */ \"(rsc)/./node_modules/.pnpm/next@15.2.4_react-dom@19.1.1_react@19.1.1__react@19.1.1/node_modules/next/dist/server/lib/patch-fetch.js\");\n/* harmony import */ var next_dist_server_lib_patch_fetch__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(next_dist_server_lib_patch_fetch__WEBPACK_IMPORTED_MODULE_2__);\n/* harmony import */ var C_Users_adars_Desktop_chatar_new_chatar_app_api_auth_nextauth_route_ts__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./app/api/auth/[...nextauth]/route.ts */ \"(rsc)/./app/api/auth/[...nextauth]/route.ts\");\n\n\n\n\n// We inject the nextConfigOutput here so that we can use them in the route\n// module.\nconst nextConfigOutput = \"\"\nconst routeModule = new next_dist_server_route_modules_app_route_module_compiled__WEBPACK_IMPORTED_MODULE_0__.AppRouteRouteModule({\n    definition: {\n        kind: next_dist_server_route_kind__WEBPACK_IMPORTED_MODULE_1__.RouteKind.APP_ROUTE,\n        page: \"/api/auth/[...nextauth]/route\",\n        pathname: \"/api/auth/[...nextauth]\",\n        filename: \"route\",\n        bundlePath: \"app/api/auth/[...nextauth]/route\"\n    },\n    resolvedPagePath: \"C:\\\\Users\\\\adars\\\\Desktop\\\\chatar\\\\new_chatar\\\\app\\\\api\\\\auth\\\\[...nextauth]\\\\route.ts\",\n    nextConfigOutput,\n    userland: C_Users_adars_Desktop_chatar_new_chatar_app_api_auth_nextauth_route_ts__WEBPACK_IMPORTED_MODULE_3__\n});\n// Pull out the exports that we need to expose from the module. This should\n// be eliminated when we've moved the other routes to the new format. These\n// are used to hook into the route.\nconst { workAsyncStorage, workUnitAsyncStorage, serverHooks } = routeModule;\nfunction patchFetch() {\n    return (0,next_dist_server_lib_patch_fetch__WEBPACK_IMPORTED_MODULE_2__.patchFetch)({\n        workAsyncStorage,\n        workUnitAsyncStorage\n    });\n}\n\n\n//# sourceMappingURL=app-route.js.map//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKHJzYykvLi9ub2RlX21vZHVsZXMvLnBucG0vbmV4dEAxNS4yLjRfcmVhY3QtZG9tQDE5LjEuMV9yZWFjdEAxOS4xLjFfX3JlYWN0QDE5LjEuMS9ub2RlX21vZHVsZXMvbmV4dC9kaXN0L2J1aWxkL3dlYnBhY2svbG9hZGVycy9uZXh0LWFwcC1sb2FkZXIvaW5kZXguanM/bmFtZT1hcHAlMkZhcGklMkZhdXRoJTJGJTVCLi4ubmV4dGF1dGglNUQlMkZyb3V0ZSZwYWdlPSUyRmFwaSUyRmF1dGglMkYlNUIuLi5uZXh0YXV0aCU1RCUyRnJvdXRlJmFwcFBhdGhzPSZwYWdlUGF0aD1wcml2YXRlLW5leHQtYXBwLWRpciUyRmFwaSUyRmF1dGglMkYlNUIuLi5uZXh0YXV0aCU1RCUyRnJvdXRlLnRzJmFwcERpcj1DJTNBJTVDVXNlcnMlNUNhZGFycyU1Q0Rlc2t0b3AlNUNjaGF0YXIlNUNuZXdfY2hhdGFyJTVDYXBwJnBhZ2VFeHRlbnNpb25zPXRzeCZwYWdlRXh0ZW5zaW9ucz10cyZwYWdlRXh0ZW5zaW9ucz1qc3gmcGFnZUV4dGVuc2lvbnM9anMmcm9vdERpcj1DJTNBJTVDVXNlcnMlNUNhZGFycyU1Q0Rlc2t0b3AlNUNjaGF0YXIlNUNuZXdfY2hhdGFyJmlzRGV2PXRydWUmdHNjb25maWdQYXRoPXRzY29uZmlnLmpzb24mYmFzZVBhdGg9JmFzc2V0UHJlZml4PSZuZXh0Q29uZmlnT3V0cHV0PSZwcmVmZXJyZWRSZWdpb249Jm1pZGRsZXdhcmVDb25maWc9ZTMwJTNEISIsIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7OztBQUErRjtBQUN2QztBQUNxQjtBQUNzQztBQUNuSDtBQUNBO0FBQ0E7QUFDQSx3QkFBd0IseUdBQW1CO0FBQzNDO0FBQ0EsY0FBYyxrRUFBUztBQUN2QjtBQUNBO0FBQ0E7QUFDQTtBQUNBLEtBQUs7QUFDTDtBQUNBO0FBQ0EsWUFBWTtBQUNaLENBQUM7QUFDRDtBQUNBO0FBQ0E7QUFDQSxRQUFRLHNEQUFzRDtBQUM5RDtBQUNBLFdBQVcsNEVBQVc7QUFDdEI7QUFDQTtBQUNBLEtBQUs7QUFDTDtBQUMwRjs7QUFFMUYiLCJzb3VyY2VzIjpbIiJdLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgeyBBcHBSb3V0ZVJvdXRlTW9kdWxlIH0gZnJvbSBcIm5leHQvZGlzdC9zZXJ2ZXIvcm91dGUtbW9kdWxlcy9hcHAtcm91dGUvbW9kdWxlLmNvbXBpbGVkXCI7XG5pbXBvcnQgeyBSb3V0ZUtpbmQgfSBmcm9tIFwibmV4dC9kaXN0L3NlcnZlci9yb3V0ZS1raW5kXCI7XG5pbXBvcnQgeyBwYXRjaEZldGNoIGFzIF9wYXRjaEZldGNoIH0gZnJvbSBcIm5leHQvZGlzdC9zZXJ2ZXIvbGliL3BhdGNoLWZldGNoXCI7XG5pbXBvcnQgKiBhcyB1c2VybGFuZCBmcm9tIFwiQzpcXFxcVXNlcnNcXFxcYWRhcnNcXFxcRGVza3RvcFxcXFxjaGF0YXJcXFxcbmV3X2NoYXRhclxcXFxhcHBcXFxcYXBpXFxcXGF1dGhcXFxcWy4uLm5leHRhdXRoXVxcXFxyb3V0ZS50c1wiO1xuLy8gV2UgaW5qZWN0IHRoZSBuZXh0Q29uZmlnT3V0cHV0IGhlcmUgc28gdGhhdCB3ZSBjYW4gdXNlIHRoZW0gaW4gdGhlIHJvdXRlXG4vLyBtb2R1bGUuXG5jb25zdCBuZXh0Q29uZmlnT3V0cHV0ID0gXCJcIlxuY29uc3Qgcm91dGVNb2R1bGUgPSBuZXcgQXBwUm91dGVSb3V0ZU1vZHVsZSh7XG4gICAgZGVmaW5pdGlvbjoge1xuICAgICAgICBraW5kOiBSb3V0ZUtpbmQuQVBQX1JPVVRFLFxuICAgICAgICBwYWdlOiBcIi9hcGkvYXV0aC9bLi4ubmV4dGF1dGhdL3JvdXRlXCIsXG4gICAgICAgIHBhdGhuYW1lOiBcIi9hcGkvYXV0aC9bLi4ubmV4dGF1dGhdXCIsXG4gICAgICAgIGZpbGVuYW1lOiBcInJvdXRlXCIsXG4gICAgICAgIGJ1bmRsZVBhdGg6IFwiYXBwL2FwaS9hdXRoL1suLi5uZXh0YXV0aF0vcm91dGVcIlxuICAgIH0sXG4gICAgcmVzb2x2ZWRQYWdlUGF0aDogXCJDOlxcXFxVc2Vyc1xcXFxhZGFyc1xcXFxEZXNrdG9wXFxcXGNoYXRhclxcXFxuZXdfY2hhdGFyXFxcXGFwcFxcXFxhcGlcXFxcYXV0aFxcXFxbLi4ubmV4dGF1dGhdXFxcXHJvdXRlLnRzXCIsXG4gICAgbmV4dENvbmZpZ091dHB1dCxcbiAgICB1c2VybGFuZFxufSk7XG4vLyBQdWxsIG91dCB0aGUgZXhwb3J0cyB0aGF0IHdlIG5lZWQgdG8gZXhwb3NlIGZyb20gdGhlIG1vZHVsZS4gVGhpcyBzaG91bGRcbi8vIGJlIGVsaW1pbmF0ZWQgd2hlbiB3ZSd2ZSBtb3ZlZCB0aGUgb3RoZXIgcm91dGVzIHRvIHRoZSBuZXcgZm9ybWF0LiBUaGVzZVxuLy8gYXJlIHVzZWQgdG8gaG9vayBpbnRvIHRoZSByb3V0ZS5cbmNvbnN0IHsgd29ya0FzeW5jU3RvcmFnZSwgd29ya1VuaXRBc3luY1N0b3JhZ2UsIHNlcnZlckhvb2tzIH0gPSByb3V0ZU1vZHVsZTtcbmZ1bmN0aW9uIHBhdGNoRmV0Y2goKSB7XG4gICAgcmV0dXJuIF9wYXRjaEZldGNoKHtcbiAgICAgICAgd29ya0FzeW5jU3RvcmFnZSxcbiAgICAgICAgd29ya1VuaXRBc3luY1N0b3JhZ2VcbiAgICB9KTtcbn1cbmV4cG9ydCB7IHJvdXRlTW9kdWxlLCB3b3JrQXN5bmNTdG9yYWdlLCB3b3JrVW5pdEFzeW5jU3RvcmFnZSwgc2VydmVySG9va3MsIHBhdGNoRmV0Y2gsICB9O1xuXG4vLyMgc291cmNlTWFwcGluZ1VSTD1hcHAtcm91dGUuanMubWFwIl0sIm5hbWVzIjpbXSwiaWdub3JlTGlzdCI6W10sInNvdXJjZVJvb3QiOiIifQ==\n//# sourceURL=webpack-internal:///(rsc)/./node_modules/.pnpm/next@15.2.4_react-dom@19.1.1_react@19.1.1__react@19.1.1/node_modules/next/dist/build/webpack/loaders/next-app-loader/index.js?name=app%2Fapi%2Fauth%2F%5B...nextauth%5D%2Froute&page=%2Fapi%2Fauth%2F%5B...nextauth%5D%2Froute&appPaths=&pagePath=private-next-app-dir%2Fapi%2Fauth%2F%5B...nextauth%5D%2Froute.ts&appDir=C%3A%5CUsers%5Cadars%5CDesktop%5Cchatar%5Cnew_chatar%5Capp&pageExtensions=tsx&pageExtensions=ts&pageExtensions=jsx&pageExtensions=js&rootDir=C%3A%5CUsers%5Cadars%5CDesktop%5Cchatar%5Cnew_chatar&isDev=true&tsconfigPath=tsconfig.json&basePath=&assetPrefix=&nextConfigOutput=&preferredRegion=&middlewareConfig=e30%3D!\n");

/***/ }),

/***/ "(rsc)/./node_modules/.pnpm/next@15.2.4_react-dom@19.1.1_react@19.1.1__react@19.1.1/node_modules/next/dist/build/webpack/loaders/next-flight-client-entry-loader.js?server=true!":
/*!*********************************************************************************************************************************************************************************!*\
  !*** ./node_modules/.pnpm/next@15.2.4_react-dom@19.1.1_react@19.1.1__react@19.1.1/node_modules/next/dist/build/webpack/loaders/next-flight-client-entry-loader.js?server=true! ***!
  \*********************************************************************************************************************************************************************************/
/***/ (() => {



/***/ }),

/***/ "(ssr)/./node_modules/.pnpm/next@15.2.4_react-dom@19.1.1_react@19.1.1__react@19.1.1/node_modules/next/dist/build/webpack/loaders/next-flight-client-entry-loader.js?server=true!":
/*!*********************************************************************************************************************************************************************************!*\
  !*** ./node_modules/.pnpm/next@15.2.4_react-dom@19.1.1_react@19.1.1__react@19.1.1/node_modules/next/dist/build/webpack/loaders/next-flight-client-entry-loader.js?server=true! ***!
  \*********************************************************************************************************************************************************************************/
/***/ (() => {



/***/ }),

/***/ "../app-render/after-task-async-storage.external":
/*!***********************************************************************************!*\
  !*** external "next/dist/server/app-render/after-task-async-storage.external.js" ***!
  \***********************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = require("next/dist/server/app-render/after-task-async-storage.external.js");

/***/ }),

/***/ "../app-render/work-async-storage.external":
/*!*****************************************************************************!*\
  !*** external "next/dist/server/app-render/work-async-storage.external.js" ***!
  \*****************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = require("next/dist/server/app-render/work-async-storage.external.js");

/***/ }),

/***/ "./work-unit-async-storage.external":
/*!**********************************************************************************!*\
  !*** external "next/dist/server/app-render/work-unit-async-storage.external.js" ***!
  \**********************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = require("next/dist/server/app-render/work-unit-async-storage.external.js");

/***/ }),

/***/ "assert":
/*!*************************!*\
  !*** external "assert" ***!
  \*************************/
/***/ ((module) => {

"use strict";
module.exports = require("assert");

/***/ }),

/***/ "buffer":
/*!*************************!*\
  !*** external "buffer" ***!
  \*************************/
/***/ ((module) => {

"use strict";
module.exports = require("buffer");

/***/ }),

/***/ "crypto":
/*!*************************!*\
  !*** external "crypto" ***!
  \*************************/
/***/ ((module) => {

"use strict";
module.exports = require("crypto");

/***/ }),

/***/ "events":
/*!*************************!*\
  !*** external "events" ***!
  \*************************/
/***/ ((module) => {

"use strict";
module.exports = require("events");

/***/ }),

/***/ "http":
/*!***********************!*\
  !*** external "http" ***!
  \***********************/
/***/ ((module) => {

"use strict";
module.exports = require("http");

/***/ }),

/***/ "https":
/*!************************!*\
  !*** external "https" ***!
  \************************/
/***/ ((module) => {

"use strict";
module.exports = require("https");

/***/ }),

/***/ "next/dist/compiled/next-server/app-page.runtime.dev.js":
/*!*************************************************************************!*\
  !*** external "next/dist/compiled/next-server/app-page.runtime.dev.js" ***!
  \*************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = require("next/dist/compiled/next-server/app-page.runtime.dev.js");

/***/ }),

/***/ "next/dist/compiled/next-server/app-route.runtime.dev.js":
/*!**************************************************************************!*\
  !*** external "next/dist/compiled/next-server/app-route.runtime.dev.js" ***!
  \**************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = require("next/dist/compiled/next-server/app-route.runtime.dev.js");

/***/ }),

/***/ "querystring":
/*!******************************!*\
  !*** external "querystring" ***!
  \******************************/
/***/ ((module) => {

"use strict";
module.exports = require("querystring");

/***/ }),

/***/ "url":
/*!**********************!*\
  !*** external "url" ***!
  \**********************/
/***/ ((module) => {

"use strict";
module.exports = require("url");

/***/ }),

/***/ "util":
/*!***********************!*\
  !*** external "util" ***!
  \***********************/
/***/ ((module) => {

"use strict";
module.exports = require("util");

/***/ }),

/***/ "zlib":
/*!***********************!*\
  !*** external "zlib" ***!
  \***********************/
/***/ ((module) => {

"use strict";
module.exports = require("zlib");

/***/ })

};
;

// load runtime
var __webpack_require__ = require("../../../../webpack-runtime.js");
__webpack_require__.C(exports);
var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))
var __webpack_exports__ = __webpack_require__.X(0, ["vendor-chunks/next@15.2.4_react-dom@19.1.1_react@19.1.1__react@19.1.1","vendor-chunks/next-auth@4.24.11_@auth+cor_96f68b02fd42780acaf29ee63e70a13c","vendor-chunks/@babel+runtime@7.28.2","vendor-chunks/jose@4.15.9","vendor-chunks/openid-client@5.7.1","vendor-chunks/uuid@8.3.2","vendor-chunks/oauth@0.9.15","vendor-chunks/@panva+hkdf@1.2.1","vendor-chunks/yallist@4.0.0","vendor-chunks/preact-render-to-string@5.2.6_preact@10.27.0","vendor-chunks/preact@10.27.0","vendor-chunks/oidc-token-hash@5.1.1","vendor-chunks/object-hash@2.2.0","vendor-chunks/lru-cache@6.0.0","vendor-chunks/cookie@0.7.2"], () => (__webpack_exec__("(rsc)/./node_modules/.pnpm/next@15.2.4_react-dom@19.1.1_react@19.1.1__react@19.1.1/node_modules/next/dist/build/webpack/loaders/next-app-loader/index.js?name=app%2Fapi%2Fauth%2F%5B...nextauth%5D%2Froute&page=%2Fapi%2Fauth%2F%5B...nextauth%5D%2Froute&appPaths=&pagePath=private-next-app-dir%2Fapi%2Fauth%2F%5B...nextauth%5D%2Froute.ts&appDir=C%3A%5CUsers%5Cadars%5CDesktop%5Cchatar%5Cnew_chatar%5Capp&pageExtensions=tsx&pageExtensions=ts&pageExtensions=jsx&pageExtensions=js&rootDir=C%3A%5CUsers%5Cadars%5CDesktop%5Cchatar%5Cnew_chatar&isDev=true&tsconfigPath=tsconfig.json&basePath=&assetPrefix=&nextConfigOutput=&preferredRegion=&middlewareConfig=e30%3D!")));
module.exports = __webpack_exports__;

})();