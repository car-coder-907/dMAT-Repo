import PageHeader from "@/components/PageHeader";
import CheckoutButton from "@/components/CheckoutButton";
import { paidProducts } from "@/lib/content";

export const metadata = { title: "Pricing | dMAT Prep Hub" };

export default function PricingPage() {
  return (
    <>
      <PageHeader
        eyebrow="Pricing"
        title="Sell individual tracks or the complete bundle."
        description="Stripe Checkout is wired through an API route. In demo mode, checkout unlocks courses locally so you can test the full flow."
      />
      <section className="section" style={{ paddingTop: 20 }}>
        <div className="grid grid-2 pricing-grid">
          {paidProducts.map((product) => (
            <article className={`card pricing-card ${product.slug === "complete-bundle" ? "highlight-card" : ""}`} key={product.slug}>
              <span className="eyebrow">{product.eyebrow}</span>
              <h3>{product.title}</h3>
              <p className="muted">{product.description}</p>
              <div className="price-line">
                <strong>{product.price}</strong>
                <span>{product.priceNote}</span>
              </div>
              <ul className="check-list">
                {product.outcomes.slice(0, 4).map((outcome) => <li key={outcome}>{outcome}</li>)}
              </ul>
              <CheckoutButton courseSlug={product.slug}>Buy {product.title}</CheckoutButton>
              <p className="small-note muted">Stripe price env: <code>{product.envPriceKey}</code></p>
            </article>
          ))}
        </div>
        <div className="notice" style={{ marginTop: 24 }}>
          <strong>Production note:</strong> for real payments, unlock access from a Stripe webhook into your database. The current MVP also has demo unlocks so you can test before connecting Stripe.
        </div>
      </section>
    </>
  );
}
