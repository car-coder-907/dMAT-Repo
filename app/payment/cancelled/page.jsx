import Link from "next/link";

export const metadata = { title: "Payment cancelled | dMAT Prep Hub" };

export default function PaymentCancelledPage() {
  return (
    <section className="section">
      <div className="card center-card">
        <span className="eyebrow">Checkout cancelled</span>
        <h1>No payment was completed.</h1>
        <p className="muted">You can return to pricing and try again.</p>
        <Link className="button" href="/pricing">Back to pricing</Link>
      </div>
    </section>
  );
}
