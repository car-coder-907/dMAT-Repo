import PageHeader from "@/components/PageHeader";
import DashboardClient from "@/components/DashboardClient";

export const metadata = { title: "Dashboard | dMAT Prep Hub" };

export default function DashboardPage() {
  return (
    <>
      <PageHeader
        eyebrow="Dashboard"
        title="Your dMAT preparation dashboard."
        description="See unlocked courses, next lessons, quiz practice, and demo progress in one place."
      />
      <section className="section" style={{ paddingTop: 20 }}>
        <DashboardClient />
      </section>
    </>
  );
}
