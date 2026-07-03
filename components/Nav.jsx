"use client";

import Link from "next/link";
import { site } from "@/lib/content";
import { useAuth } from "./AuthProvider";

const navItems = [
  ["Plan", "/plan"],
  ["Courses", "/courses"],
  ["Lessons", "/lessons"],
  ["Practice", "/practice"],
  ["Resources", "/resources"],
  ["Pricing", "/pricing"]
];

export default function Nav() {
  const { user } = useAuth();
  return (
    <header className="site-header">
      <Link href="/" className="brand" aria-label="Go to homepage">
        <span className="brand-mark">d</span>
        <span>
          <strong>{site.name}</strong>
          <small>{site.tagline}</small>
        </span>
      </Link>

      <nav className="nav-links" aria-label="Main navigation">
        {navItems.map(([label, href]) => (
          <Link key={href} href={href}>{label}</Link>
        ))}
        <Link href="/dashboard">Dashboard</Link>
      </nav>

      <Link href={user ? "/dashboard" : "/login"} className="nav-cta">
        {user ? "Dashboard" : "Sign in"}
      </Link>
    </header>
  );
}
