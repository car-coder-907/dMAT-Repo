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
            <span className="eyebrow">Protected videos</span>
            <h3>VdoCipher ready</h3>
            <p className="muted">For paid lessons, set <code>videoProvider: "vdocipher"</code> and add the uploaded video ID as <code>videoId</code> in <code>lib/content.js</code>. Then add <code>VDOCIPHER_API_SECRET</code> in Vercel.</p>
          </div>
          <div className="card">
            <span className="eyebrow">Payments</span>
            <h3>Stripe env vars</h3>
            <p className="muted">Add <code>STRIPE_SECRET_KEY</code> and each <code>STRIPE_PRICE_...</code> variable in Vercel. Without them, demo checkout is used.</p>
          </div>
        </div>

        <div className="card" style={{ marginTop: 28 }}>
          <span className="eyebrow">Protected video checklist</span>
          <h3>How to make a lesson use VdoCipher</h3>
          <p className="muted">Upload the video in VdoCipher, copy the video ID, then edit the lesson object:</p>
          <pre className="code-block">{`videoProvider: "vdocipher",
videoId: "YOUR_VDOCIPHER_VIDEO_ID",
videoUrl: ""`}</pre>
          <p className="muted">The lesson page calls <code>/api/protected-video</code>, which creates a temporary OTP from your server and embeds the VdoCipher encrypted player. Demo access is allowed while <code>DEMO_VIDEO_ACCESS_ENABLED=true</code>. In real production, connect Supabase Auth and enrollments, then set <code>DEMO_VIDEO_ACCESS_ENABLED=false</code>.</p>
        </div>

      </section>
    </>
  );
}
