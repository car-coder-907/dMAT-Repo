import Stripe from "stripe";

export async function POST(request) {
  const secretKey = process.env.STRIPE_SECRET_KEY;
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

  if (!secretKey || !webhookSecret) {
    return Response.json({ received: true, mode: "webhook not configured" });
  }

  const stripe = new Stripe(secretKey);
  const body = await request.text();
  const signature = request.headers.get("stripe-signature");

  let event;
  try {
    event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
  } catch (error) {
    return Response.json({ error: `Webhook signature failed: ${error.message}` }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object;
    const courseSlug = session.metadata?.courseSlug;
    const customerEmail = session.customer_details?.email;

    // TODO production step:
    // Insert/update this purchase in Supabase table "enrollments".
    // Example columns: email, course_slug, stripe_session_id, status, created_at.
    console.log("Payment completed", { courseSlug, customerEmail, sessionId: session.id });
  }

  return Response.json({ received: true });
}
