import Link from "next/link";

export default function CourseCard({ course }) {
  return (
    <article className="card course-card">
      <span className="eyebrow">{course.eyebrow}</span>
      <h3>{course.title}</h3>
      <p>{course.description}</p>
      <div className="meta-row">
        <span>{course.duration}</span>
        <span>{course.price}</span>
      </div>
      <div className="pill-row">
        {course.modules.slice(0, 4).map((item) => <span className="pill" key={item.title}>{item.title}</span>)}
      </div>
      <Link className="text-link" href={`/courses/${course.slug}`}>View course →</Link>
    </article>
  );
}
