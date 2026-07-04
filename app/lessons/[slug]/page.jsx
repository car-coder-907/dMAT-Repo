import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import LessonViewerClient from "@/components/LessonViewerClient";
import { lessonMap, lessons, courseMap } from "@/lib/content";

export function generateStaticParams() {
  return lessons.map((lesson) => ({ slug: lesson.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const lesson = lessonMap[slug];
  return { title: `${lesson?.title || "Lesson"} | dMAT Prep Hub` };
}

export default async function LessonDetailPage({ params }) {
  const { slug } = await params;
  const lesson = lessonMap[slug];

  if (!lesson) {
    return (
      <section className="section">
        <h1>Lesson not found</h1>
        <Link className="text-link" href="/lessons">Back to lessons</Link>
      </section>
    );
  }

  const course = courseMap[lesson.courseSlug];

  return (
    <>
      <PageHeader eyebrow={lesson.category} title={lesson.title} description={lesson.summary}>
        <div className="card" style={{ minWidth: 240 }}>
          <strong>{lesson.minutes} minutes</strong>
          <p className="muted" style={{ marginTop: 4 }}>{lesson.isFree ? "Free preview" : "Paid lesson"}</p>
          <Link className="button-secondary" href={`/courses/${course?.slug || "core-module"}`} style={{ width: "100%", marginTop: 12 }}>View course</Link>
        </div>
      </PageHeader>
      <article className="content lesson-content">
        <div className="content-card">
          <LessonViewerClient lesson={lesson} courseTitle={course?.title || "Course"} />
        </div>
      </article>
    </>
  );
}