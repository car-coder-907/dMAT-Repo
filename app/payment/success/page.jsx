import { Suspense } from "react";
import PaymentSuccessClient from "@/components/PaymentSuccessClient";

export const metadata = { title: "Payment success | dMAT Prep Hub" };

export default function PaymentSuccessPage() {
  return (
    <section className="section">
      <Suspense fallback={<div className="card">Unlocking course...</div>}>
        <PaymentSuccessClient />
      </Suspense>
    </section>
  );
}
