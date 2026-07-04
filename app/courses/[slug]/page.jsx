import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import CourseModulesClient from "@/components/CourseModulesClient";
import CheckoutButton from "@/components/CheckoutButton";
import { courseMap, courses } from "@/lib/content";

export function generateStaticParams() {
  return courses.map((course) => ({ slug: course.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const course = courseMap[slug];
  return { title: `${course?.title || "Course"} | dMAT Prep Hub` };
}

export default async function CourseDetailPage({ params }) {
  const { slug } = await params;
  const course = courseMap[slug];

  if (!course) {
    return (
      <section className="section">
        <h1>Course not found</h1>
        <Link className="text-link" href="/courses">Back to courses</Link>
      </section>
    );
  }

  return (
    <>
      <PageHeader eyebrow={course.eyebrow} title={course.title} description={course.hero}>
        <div className="card" style={{ minWidth: 260 }}>
          <strong>{course.price}</strong>
          <p className="muted" style={{ marginTop: 4 }}>{course.priceNote}</p>
          <CheckoutButton courseSlug={course.slug} className="button" style={{ width: "100%" }}>Enroll now</CheckoutButton>
        </div>
      </PageHeader>
      <section className="section" style={{ paddingTop: 20 }}>
        <div className="grid grid-2 course-overview">
          <div className="card">
            <span className="eyebrow">Outcomes</span>
            <ul className="check-list">
              {course.outcomes.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
          <div className="card">
            <span className="eyebrow">Course info</span>
            <div className="task-list" style={{ marginTop: 16 }}>
              <div className="task-item"><strong>Duration</strong><span>{course.duration}</span></div>
              <div className="task-item"><strong>Level</strong><span>{course.level}</span></div>
              <div className="task-item"><strong>Access</strong><span>Free previews + paid lessons</span></div>
            </div>
          </div>
        </div>
        <CourseModulesClient course={course} />
      </section>
    </>
  );
}