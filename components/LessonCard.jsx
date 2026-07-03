import Link from "next/link";

export default function LessonCard({ lesson }) {
  return (
    <article className="card lesson-card">
      <div className="lesson-topline">
        <span className="pill">{lesson.category}</span>
        <span className="muted">{lesson.minutes} min</span>
      </div>
      <h3>{lesson.title}</h3>
      <p>{lesson.summary}</p>
      <div className="meta-row">
        <span>{lesson.difficulty}</span>
        <span>{lesson.objectives.length} objectives</span>
      </div>
      <Link className="text-link" href={`/lessons/${lesson.slug}`}>Open lesson →</Link>
    </article>
  );
}
