import PageHeader from "@/components/PageHeader";
import ProgressClient from "@/components/ProgressClient";

export const metadata = { title: "Progress | dMAT Prep Hub" };

export default function ProgressPage() {
  return (
    <>
      <PageHeader
        eyebrow="Local dashboard"
        title="Track your practice attempts."
        description="This MVP stores progress in your browser. Later, this can become a full student dashboard with login, payments, and teacher reports."
      />
      <section className="section" style={{ paddingTop: 20 }}>
        <ProgressClient />
      </section>
    </>
  );
}
