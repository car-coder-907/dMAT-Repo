import Stripe from "stripe";
import { courseMap } from "@/lib/content";

function getBaseUrl(request) {
  return process.env.NEXT_PUBLIC_SITE_URL || new URL(request.url).origin;
}

export async function POST(request) {
  try {
    const { courseSlug } = await request.json();
    const course = courseMap[courseSlug];
    if (!course) {
      return Response.json({ error: "Unknown course" }, { status: 400 });
    }

    const baseUrl = getBaseUrl(request);
    const priceId = process.env[course.envPriceKey];
    const secretKey = process.env.STRIPE_SECRET_KEY;

    if (!secretKey || !priceId) {
      return Response.json({
        url: `${baseUrl}/payment/success?course=${encodeURIComponent(courseSlug)}&demo=1`,
        demo: true
      });
    }

    const stripe = new Stripe(secretKey);
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: [{ price: priceId, quantity: 1 }],
      success_url: `${baseUrl}/payment/success?session_id={CHECKOUT_SESSION_ID}&course=${encodeURIComponent(courseSlug)}`,
      cancel_url: `${baseUrl}/payment/cancelled`,
      metadata: { courseSlug },
      allow_promotion_codes: true
    });

    return Response.json({ url: session.url, demo: false });
  } catch (error) {
    console.error("Checkout error", error);
    return Response.json({ error: "Unable to create checkout session" }, { status: 500 });
  }
}
