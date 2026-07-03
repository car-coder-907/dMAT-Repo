import PageHeader from "@/components/PageHeader";
import { site } from "@/lib/content";

export const metadata = { title: "Contact | dMAT Prep Hub" };

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Collect student enquiries and course requests."
        description="This form uses mailto in the MVP. Connect it to Formspree, Google Forms, Airtable, Supabase, or your own API when you deploy."
      />
      <section className="section" style={{ paddingTop: 20 }}>
        <div className="grid grid-2">
          <div className="card">
            <span className="eyebrow">Student enquiry</span>
            <form className="form" action={`mailto:${site.email}`} method="post" encType="text/plain">
              <label>
                Name
                <input name="name" placeholder="Your name" required />
              </label>
              <label>
                Email
                <input type="email" name="email" placeholder="you@example.com" required />
              </label>
              <label>
                Target course
                <select name="course" defaultValue="Core Module Mastery">
                  <option>Core Module Mastery</option>
                  <option>Data Science Subject Prep</option>
                  <option>Battery Science & Engineering Prep</option>
                  <option>Complete Bundle</option>
                  <option>Not sure yet</option>
                </select>
              </label>
              <label>
                Message
                <textarea name="message" placeholder="Tell us your exam timeline and target programme." />
              </label>
              <button className="button" type="submit">Send enquiry</button>
            </form>
          </div>
          <div className="card">
            <span className="eyebrow">Founder checklist</span>
            <h2>Before launch</h2>
            <ul className="check-list">
              <li>Replace placeholder email, WhatsApp, and domain in <code>lib/content.js</code>.</li>
              <li>Replace placeholder lesson videos with your sample videos.</li>
              <li>Deploy to Vercel and add a custom domain.</li>
              <li>Add Stripe price IDs to Vercel environment variables.</li>
              <li>Switch demo login to Supabase Auth before accepting real paid users.</li>
            </ul>
            <p className="muted" style={{ marginTop: 20 }}>Contact email placeholder: {site.email}</p>
          </div>
        </div>
      </section>
    </>
  );
}
