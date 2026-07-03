import PageHeader from "@/components/PageHeader";
import CourseCard from "@/components/CourseCard";
import { courses } from "@/lib/content";

export const metadata = { title: "Courses | dMAT Prep Hub" };

export default function CoursesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Courses"
        title="Structured dMAT preparation tracks."
        description="Each course contains modules, lesson videos, drills, and free preview lessons. Paid modules unlock after checkout."
      />
      <section className="section" style={{ paddingTop: 20 }}>
        <div className="grid grid-3">
          {courses.map((course) => <CourseCard key={course.slug} course={course} />)}
        </div>
      </section>
    </>
  );
}
