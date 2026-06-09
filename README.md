# Pune Private Socials

A Pune-only invite-based private party discovery platform built with Next.js App Router, TypeScript, Tailwind CSS, Prisma, PostgreSQL, and NextAuth credentials auth.

## Features

- Private, premium landing page for Pune-only socials
- BookMyShow-inspired discovery with search, area, date, budget, and type filters
- Rich event detail pages with organizer, rules, FAQs, location privacy, and request panel
- Support, Terms, Privacy, Refund Policy, and Host Policy pages
- Approved events listing without public exact addresses
- Event details reveal exact location only to approved guests
- 18+ registration and profile verification fields
- Signup requests stay pending until admin verification
- Unverified users cannot log in or request invites
- Login-only host onboarding
- Paid host listing workflow with manual UPI/bank reference tracking
- Admin payment verification and one-click host application publishing
- User dashboard for profile, invite requests, and host submissions
- Host dashboard controls for approving or rejecting guest invite requests
- Admin dashboard for users, events, host applications, payment status, and invite requests
- Admin detail pages for user verification and host payment review
- Prisma seed with sample Pune events and one admin user

## Local setup

1. Install dependencies:

```bash
npm install
```

2. Copy environment variables:

```bash
cp .env.example .env
```

3. Fill `.env`:

```env
DATABASE_URL="postgresql://USER:PASSWORD@HOST:PORT/DATABASE?schema=public"
NEXTAUTH_SECRET="replace-with-a-long-random-secret"
NEXTAUTH_URL="http://localhost:3000"
HOSTING_FEE_INR="999"
PLATFORM_UPI_ID="your-upi-id@bank"
```

`PLATFORM_UPI_ID` is where hosts pay you before submitting a party for review. The app stores their payment reference for admin verification.

4. Generate Prisma client:

```bash
npx prisma generate
```

5. Run migrations:

```bash
npx prisma migrate dev --name init
```

If you already ran the first migration before this upgrade, run:

```bash
npx prisma migrate dev --name host_payments
```

6. Seed the database:

```bash
npx prisma db seed
```

7. Start the app:

```bash
npm run dev
```

Open `http://localhost:3000`.

## Seed admin

- Email: `admin@punesocials.com`
- Password: `Admin@12345`

## New user verification flow

1. A new visitor clicks `Sign up` or `Apply as Guest`.
2. They submit profile details and 18+ confirmation.
3. The account is stored as pending with `isVerified = false`.
4. The user cannot log in yet.
5. Admin logs in at `/admin` and verifies the user.
6. After verification, the user can log in, request invites, and apply to host.

## Host payment flow

1. Host logs in.
2. Host opens `/host`.
3. Host pays the configured `HOSTING_FEE_INR` to `PLATFORM_UPI_ID`.
4. Host submits party details and payment reference.
5. Admin verifies the payment in `/admin`.
6. Admin approves the host application.
7. The app publishes the party as an approved event.

No public page shows exact addresses. Guests still need host approval before exact location is shown.

## Production checklist before public launch

- Replace `PLATFORM_UPI_ID` with your real payment destination.
- Replace support email copy with your real support address.
- Review Terms, Privacy, Refund Policy, and Host Policy with a qualified professional.
- Use manual payment verification only for MVP; add Razorpay or another payment gateway for automated production payment confirmation.
- Keep exact event locations private and visible only after host approval.

## Vercel deployment

1. Push this project to GitHub.
2. Create a PostgreSQL database with Neon, Supabase, Railway, or Vercel Postgres.
3. Add these Vercel environment variables:
   - `DATABASE_URL`
   - `NEXTAUTH_SECRET`
   - `NEXTAUTH_URL` set to your deployed domain, for example `https://your-app.vercel.app`
   - `HOSTING_FEE_INR`
   - `PLATFORM_UPI_ID`
4. Deploy the project on Vercel.
5. Run migrations against production from your machine or CI:

```bash
npx prisma migrate deploy
```

6. Optionally seed production:

```bash
npx prisma db seed
```

## Privacy and safety notes

Exact event addresses are stored in `exactLocation`, but public event cards and public details never show them. Approved invite requests are required before the dashboard or event detail page reveals the exact location to that user.

Disclaimer: We only promote safe, verified, and legal private socials. Exact location is never shown publicly.
