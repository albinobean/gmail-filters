# Gmail Filters - NextAuth Example

1. Copy .env.example to .env.local and fill GOOGLE_CLIENT_ID/SECRET and NEXTAUTH_SECRET.
2. Register OAuth client in Google Cloud and add redirect URIs:
   - http://localhost:3000/api/auth/callback/google
   - (production) https://<YOUR_DOMAIN>/api/auth/callback/google
3. Install dependencies: npm install
4. Run locally: npm run dev
5. Visit http://localhost:3000 and sign in with Google.
