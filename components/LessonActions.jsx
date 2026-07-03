"use client";

import Link from "next/link";
import { useAuth } from "./AuthProvider";

export default function LessonActions({ lesson }) {
  const { completedLessons, completeLesson, hasEnrollment } = useAuth();
  const unlocked = lesson.isFree || hasEnrollment(lesson.courseSlug);
  const completed = completedLessons.includes(lesson.slug);

  if (!unlocked) {
    return (
      <div className="locked-box">
        <strong>This is a paid lesson.</strong>
        <p className="muted">Enroll in the course to unlock this video and the full lesson notes.</p>
        <Link className="button" href={`/pricing?course=${lesson.courseSlug}`}>Unlock course</Link>
      </div>
    );
  }

  return (
    <div className="action-row">
      <button className="button" onClick={() => completeLesson(lesson.slug)} disabled={completed}>
        {completed ? "Marked complete" : "Mark lesson complete"}
      </button>
      <Link className="button-secondary" href="/practice">Practise now</Link>
    </div>
  );
}
