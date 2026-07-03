import PageHeader from "@/components/PageHeader";
import PracticeClient from "@/components/PracticeClient";

export const metadata = { title: "Practice | dMAT Prep Hub" };

export default function PracticePage() {
  return (
    <>
      <PageHeader
        eyebrow="Free diagnostic"
        title="Practise with original exam-style questions."
        description="This starter quiz uses original questions inspired by the skill types, not copied from official materials. Your attempt is saved locally for the progress page."
      />
      <section className="section" style={{ paddingTop: 20 }}>
        <PracticeClient />
      </section>
    </>
  );
}
