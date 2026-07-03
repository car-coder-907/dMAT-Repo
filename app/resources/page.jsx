import PageHeader from "@/components/PageHeader";
import { officialResources } from "@/lib/content";

export const metadata = { title: "Resources | dMAT Prep Hub" };

export default function ResourcesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Official links + setup notes"
        title="Use official resources safely and configure your platform."
        description="Link to official videos/resources instead of copying protected material. This page also explains where to edit lessons, videos, and payment settings."
      />
      <section className="section" style={{ paddingTop: 20 }}>
        <div className="notice" style={{ marginBottom: 24 }}>
          <strong>Important:</strong> This is an independent preparation product. Students should always check the official dMAT website for the latest exam rules, registration steps, and official information.
        </div>

        <div className="grid grid-2" style={{ marginBottom: 28 }}>
          {officialResources.map((item) => (
            <article className="card" key={item.url}>
              <span className="eyebrow">Official video</span>
              <h3>{item.title}</h3>
              <p className="muted">Opens the official external video/resource in a new tab.</p>
              <a className="text-link" href={item.url} target="_blank" rel="noreferrer">Open resource →</a>
            </article>
          ))}
        </div>

        <div className="grid grid-3">
          <div className="card">
            <span className="eyebrow">Edit content</span>
            <h3>Lessons and modules</h3>
            <p className="muted">Open <code>lib/content.js</code> to add lessons, course modules, quiz sets, prices, and video embed URLs.</p>
          </div>
          <div className="card">
            <span className="eyebrow">Video hosting</span>
            <h3>Replace placeholders</h3>
            <p className="muted">Use YouTube/Vimeo for previews. Use VdoCipher, Bunny Stream, Mux, or Cloudflare Stream for paid videos with stronger access controls.</p>
          </div>
          <div className="card">
            <span className="eyebrow">Payments</span>
            <h3>Stripe env vars</h3>
            <p className="muted">Add <code>STRIPE_SECRET_KEY</code> and each <code>STRIPE_PRICE_...</code> variable in Vercel. Without them, demo checkout is used.</p>
          </div>
        </div>
      </section>
    </>
  );
}
