# dMAT Prep Hub

A Vercel-ready Next.js learning platform for dMAT course preparation.

This version includes a VdoCipher-ready protected video flow.

## What is included

- Home page
- Study plan page
- Course pages
- Course detail pages with modules
- Lesson library
- Lesson detail pages with embedded and protected video support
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
- Protected video API route for VdoCipher OTP playback

The app runs without credentials in demo mode. Stripe, Supabase, and VdoCipher can be connected later for production.

---

## 1. Run locally

```bash
npm install
npm run dev
```

Open:

```text
http://localhost:3000
```

---

## 2. Test the demo flow locally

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

---

## 3. Add normal embed videos

Open:

```text
lib/content.js
```

For YouTube/Vimeo/unprotected preview videos, use:

```js
videoProvider: "embed",
videoUrl: "https://www.youtube.com/embed/YOUR_VIDEO_ID"
```

For a small demo MP4 stored in `public/videos`, use:

```js
videoProvider: "embed",
videoUrl: "/videos/intro.mp4"
```

Do not upload real paid course videos directly to GitHub/Vercel. Use protected hosting.

---

## 4. Add protected VdoCipher videos

### Step A: Upload video to VdoCipher

1. Create/login to VdoCipher.
2. Upload your course video.
3. Copy the VdoCipher video ID from the video dashboard.

### Step B: Edit lesson data

In `lib/content.js`, edit the lesson object:

```js
videoProvider: "vdocipher",
videoId: "YOUR_VDOCIPHER_VIDEO_ID",
videoUrl: ""
```

The lesson page will call this server route:

```text
/api/protected-video
```

That route checks access, asks VdoCipher for a temporary OTP/playbackInfo pair, and returns the iframe URL to the frontend.

### Step C: Add Vercel environment variables

In Vercel → Project → Settings → Environment Variables, add:

```text
VDOCIPHER_API_SECRET=your_vdocipher_api_secret
VDOCIPHER_OTP_TTL_SECONDS=300
VDOCIPHER_WATERMARK_ENABLED=true
DEMO_VIDEO_ACCESS_ENABLED=true
```

Keep `DEMO_VIDEO_ACCESS_ENABLED=true` only while testing the current demo login/localStorage flow.

For real production, connect Supabase Auth + enrollments and set:

```text
DEMO_VIDEO_ACCESS_ENABLED=false
```

### Why Supabase is needed for real protection

The current login is demo-only and stored in the browser. Browser localStorage cannot securely prove payment to a server. Real paid video access must be checked on the server with real auth and database enrollments.

Production flow should be:

1. Student signs in with Supabase Auth.
2. Student buys course through Stripe Checkout.
3. Stripe webhook receives `checkout.session.completed`.
4. Webhook inserts an active row into Supabase `enrollments`.
5. `/api/protected-video` verifies the Supabase session and enrollment before requesting VdoCipher OTP.

---

## 5. Edit courses, modules, lessons, prices

All content is currently in:

```text
lib/content.js
```

Important objects:

- `site`: website name, email, WhatsApp, domain
- `courseMap`: courses, modules, pricing, Stripe price env keys
- `lessons`: lesson pages and video URLs/IDs
- `practiceSets`: quiz questions
- `officialResources`: official external video links

---

## 6. Stripe setup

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

---

## 7. Supabase production upgrade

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

Set these environment variables:

```text
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
```

---

## 8. Deploy to Vercel

### Option A: GitHub + Vercel dashboard

1. Commit/push this project folder to GitHub.
2. Go to Vercel.
3. Click **Add New Project**.
4. Import your GitHub repository.
5. Framework should be detected as **Next.js**.
6. Add environment variables.
7. Click **Deploy**.

### Option B: Vercel CLI

```bash
npm install -g vercel
vercel login
vercel
vercel --prod
```

---

## 9. Environment variables on Vercel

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

---

## 10. Add a custom domain

In Vercel:

1. Open project settings.
2. Go to **Domains**.
3. Add your domain.
4. Follow the DNS instructions shown by Vercel.

---

## Security note

Protected streaming reduces casual piracy and link sharing, but no website can guarantee 100% prevention of screen recording. Use DRM, temporary tokens, domain restriction, and user-specific watermarking together.
