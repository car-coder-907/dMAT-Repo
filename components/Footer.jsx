import Link from "next/link";
import { site } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="footer">
      <div>
        <div className="brand footer-brand">
          <span className="brand-mark">d</span>
          <span>
            <strong>{site.name}</strong>
            <small>Independent dMAT preparation website</small>
          </span>
        </div>
        <p className="muted footer-note">
          We are not affiliated with or endorsed by g.a.s.t., TestDaF-Institut, or the official dMAT team. Always confirm rules, dates, and registration information on the official website.
        </p>
      </div>
      <div className="footer-links">
        <Link href="/plan">Study plan</Link>
        <Link href="/practice">Practice</Link>
        <Link href="/resources">Resources</Link>
        <Link href="/contact">Contact</Link>
      </div>
    </footer>
  );
}
