# dMAT Prep Hub

A Vercel-ready Next.js learning platform for dMAT course preparation.

## What is included

- Home page
- Study plan page
- Course pages
- Course detail pages with modules
- Lesson library
- Lesson detail pages with video embeds
- Free preview lessons
- Paid/locked lesson UI
- Demo login with browser localStorage
- Student dashboard
- Practice quizzes
- Progress tracking
- Pricing page
- Stripe Checkout API route
- Stripe webhook placeholder
- Contact page
- Resources page
- `.env.example`
- Optional Supabase database schema

The app runs without credentials in demo mode. Stripe and Supabase can be connected later for production.

## 1. Run locally

```bash
npm install
npm run dev
```

Open:

```text
http://localhost:3000
```

## 2. Test the flow locally

1. Open `/login`.
2. Create a demo account.
3. Open `/courses`.
4. Open a course.
5. Open a free lesson.
6. Try a paid lesson and see the lock screen.
7. Go to `/pricing`.
8. Click a buy button.
9. If Stripe keys are not configured, the app uses demo checkout and unlocks the course locally.
10. Open `/dashboard` to see your unlocked course and progress.

## 3. Replace videos

Open:

```text
lib/content.js
```

Each lesson has:

```js
videoUrl: "https://www.youtube.com/embed/YOUR_VIDEO_ID"
```

Replace it with your own embed URL.

For paid course videos, do not upload videos directly to Vercel. Use a video host like Vimeo, VdoCipher, Bunny Stream, Mux, or Cloudflare Stream.

## 4. Edit courses, modules, lessons, prices

All content is currently in:

```text
lib/content.js
```

Important objects:

- `site`: website name, email, WhatsApp, domain
- `courseMap`: courses, modules, pricing, Stripe price env keys
- `lessons`: lesson pages and video URLs
- `practiceSets`: quiz questions
- `officialResources`: official external video links

## 5. Stripe setup

The checkout API route is:

```text
app/api/create-checkout-session/route.js
```

The webhook placeholder is:

```text
app/api/stripe-webhook/route.js
```

Create Stripe products and prices, then add these environment variables:

```text
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=
STRIPE_PRICE_CORE_MODULE=
STRIPE_PRICE_DATA_SCIENCE=
STRIPE_PRICE_BATTERY=
STRIPE_PRICE_COMPLETE_BUNDLE=
NEXT_PUBLIC_SITE_URL=
```

Local testing:

1. Copy `.env.example` to `.env.local`.
2. Paste Stripe test keys and price IDs.
3. Restart the dev server.
4. Go to `/pricing` and test checkout.

Without `STRIPE_SECRET_KEY` and price IDs, demo checkout is used.

## 6. Supabase production upgrade

This MVP uses demo localStorage login so you can test quickly. For production, connect Supabase Auth and store real data in Supabase.

Suggested tables are in:

```text
supabase-schema.sql
```

Recommended production tables:

- `profiles`
- `enrollments`
- `lesson_progress`
- `quiz_attempts`

Production unlock flow:

1. Student signs in with Supabase Auth.
2. Student buys course through Stripe Checkout.
3. Stripe webhook receives `checkout.session.completed`.
4. Webhook inserts an active row into `enrollments`.
5. Lesson pages check Supabase enrollment before showing paid videos.

## 7. Deploy to Vercel

### Option A: GitHub + Vercel dashboard

1. Create a new GitHub repository.
2. Upload/push this project folder.
3. Go to Vercel.
4. Click **Add New Project**.
5. Import your GitHub repository.
6. Framework should be detected as **Next.js**.
7. Add environment variables.
8. Click **Deploy**.

### Option B: Vercel CLI

```bash
npm install -g vercel
vercel login
vercel
vercel --prod
```

## 8. Environment variables on Vercel

In Vercel:

1. Open your project.
2. Go to **Settings**.
3. Go to **Environment Variables**.
4. Add the variables from `.env.example`.
5. Redeploy after changing variables.

For production, set:

```text
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

or your Vercel URL while testing:

```text
NEXT_PUBLIC_SITE_URL=https://your-project.vercel.app
```

## 9. Add a custom domain

In Vercel:

1. Open project settings.
2. Go to **Domains**.
3. Add your domain.
4. Follow the DNS instructions shown by Vercel.

## 10. Important production notes

- Demo login is not secure enough for paid users.
- Demo payment unlock is only for testing.
- Real paid access should be stored in Supabase or another database.
- Paid videos should use a secure video platform with domain restrictions, signed URLs, DRM if needed, and watermarking.
- No website can fully stop screen recording. Use watermarking and protected video delivery to reduce piracy.

## Useful commands

```bash
npm run dev
npm run build
npm run start
```
