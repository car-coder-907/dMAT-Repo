import { Suspense } from "react";
import PageHeader from "@/components/PageHeader";
import LoginClient from "@/components/LoginClient";

export const metadata = { title: "Sign in | dMAT Prep Hub" };

export default function LoginPage() {
  return (
    <>
      <PageHeader
        eyebrow="Student login"
        title="Sign in and continue your preparation."
        description="Use the demo login now. When you connect Supabase later, this page can become your real authentication entry point."
      />
      <section className="section" style={{ paddingTop: 20 }}>
        <Suspense fallback={<div className="card">Loading login...</div>}>
          <LoginClient />
        </Suspense>
      </section>
    </>
  );
}
