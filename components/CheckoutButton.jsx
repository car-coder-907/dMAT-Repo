"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "./AuthProvider";

export default function CheckoutButton({ courseSlug, children = "Enroll now", className = "button" }) {
  const { isLoggedIn } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  async function startCheckout() {
    setError("");
    if (!isLoggedIn) {
      router.push(`/login?redirect=/pricing?course=${courseSlug}`);
      return;
    }
    setLoading(true);
    try {
      const response = await fetch("/api/create-checkout-session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ courseSlug })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Checkout failed");
      window.location.href = data.url;
    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <button className={className} onClick={startCheckout} disabled={loading}>
        {loading ? "Opening checkout..." : children}
      </button>
      {error ? <p className="error-text">{error}</p> : null}
    </>
  );
}
