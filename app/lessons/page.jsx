import PageHeader from "@/components/PageHeader";
import LessonCard from "@/components/LessonCard";
import { lessons } from "@/lib/content";

export const metadata = { title: "Lessons | dMAT Prep Hub" };

export default function LessonsPage() {
  const categories = [...new Set(lessons.map((lesson) => lesson.category))];

  return (
    <>
      <PageHeader
        eyebrow="Lesson library"
        title="Video lessons and drills by module."
        description="Free previews are open. Paid lessons show a lock screen until the student enrolls in the related course."
      />
      <section className="section" style={{ paddingTop: 20 }}>
        {categories.map((category) => (
          <div key={category} style={{ marginBottom: 34 }}>
            <div className="section-title" style={{ marginBottom: 16 }}>
              <div>
                <span className="eyebrow">{category}</span>
                <h2>{category} lessons</h2>
              </div>
            </div>
            <div className="grid grid-3">
              {lessons.filter((lesson) => lesson.category === category).map((lesson) => (
                <LessonCard key={lesson.slug} lesson={lesson} />
              ))}
            </div>
          </div>
        ))}
      </section>
    </>
  );
}
