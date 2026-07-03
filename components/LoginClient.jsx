"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useAuth } from "./AuthProvider";

export default function LoginClient() {
  const { login, user, logout } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirect = searchParams.get("redirect") || "/dashboard";
  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");

  function handleSubmit(event) {
    event.preventDefault();
    login({ name, email });
    router.push(redirect);
  }

  return (
    <div className="auth-card">
      {user ? (
        <div className="notice success-notice">
          <strong>You are signed in as {user.name}</strong>
          <p className="muted" style={{ marginBottom: 12 }}>{user.email}</p>
          <button className="button-secondary" onClick={logout}>Sign out</button>
        </div>
      ) : null}
      <form className="form" onSubmit={handleSubmit}>
        <label>
          Name
          <input value={name} onChange={(event) => setName(event.target.value)} placeholder="Your name" required />
        </label>
        <label>
          Email
          <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" required />
        </label>
        <button className="button" type="submit">Continue to dashboard</button>
      </form>
      <p className="muted small-note">
        This MVP uses local browser demo login so you can test the full flow immediately. The code also includes deployment notes for Supabase Auth when you are ready for real accounts.
      </p>
    </div>
  );
}
