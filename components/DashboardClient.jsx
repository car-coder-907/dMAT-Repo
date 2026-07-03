"use client";

import Link from "next/link";
import { courses, lessons, practiceSets } from "@/lib/content";
import { useAuth } from "./AuthProvider";

export default function DashboardClient() {
  const { ready, user, enrollments, completedLessons, resetDemo } = useAuth();

  if (!ready) return <div className="card">Loading dashboard...</div>;

  if (!user) {
    return (
      <div className="card center-card">
        <h2>Sign in to view your dashboard</h2>
        <p className="muted">Create a demo account first. It takes 10 seconds and unlocks the student dashboard flow.</p>
        <Link className="button" href="/login?redirect=/dashboard">Sign in</Link>
      </div>
    );
  }

  const totalLessons = lessons.length;
  const completedCount = completedLessons.length;
  const completion = Math.round((completedCount / totalLessons) * 100);
  const unlockedCourses = courses.filter((course) => enrollments.includes(course.slug) || enrollments.includes("complete-bundle"));
  const nextLessons = lessons.filter((lesson) => !completedLessons.includes(lesson.slug)).slice(0, 4);

  return (
    <div className="dashboard-grid">
      <div className="card dashboard-welcome">
        <span className="eyebrow">Student dashboard</span>
        <h2>Welcome back, {user.name}</h2>
        <p className="muted">Track lesson progress, enrolled modules, and starter quiz completion from one place.</p>
        <div className="action-row">
          <Link className="button" href="/lessons">Continue lessons</Link>
          <Link className="button-secondary" href="/practice">Take practice quiz</Link>
        </div>
      </div>

      <div className="card">
        <div className="dashboard-top">
          <div>
            <span className="eyebrow">Progress</span>
            <h3>{completion}% complete</h3>
          </div>
          <div className="score-ring"><span>{completion}%</span></div>
        </div>
        <div className="progress-bar"><span style={{ width: `${completion}%` }} /></div>
        <p className="muted">{completedCount} of {totalLessons} lessons marked complete.</p>
      </div>

      <div className="card">
        <span className="eyebrow">Unlocked courses</span>
        {unlockedCourses.length ? (
          <div className="task-list" style={{ marginTop: 14 }}>
            {unlockedCourses.map((course) => (
              <div className="task-item" key={course.slug}>
                <div>
                  <strong>{course.title}</strong>
                  <small>{course.duration}</small>
                </div>
                <Link className="text-link" href={`/courses/${course.slug}`}>Open</Link>
              </div>
            ))}
          </div>
        ) : (
          <>
            <p className="muted">No paid course is unlocked yet. Free preview lessons are already available.</p>
            <Link className="button-secondary" href="/pricing">View pricing</Link>
          </>
        )}
      </div>

      <div className="card">
        <span className="eyebrow">Next lessons</span>
        <div className="task-list" style={{ marginTop: 14 }}>
          {nextLessons.map((lesson) => (
            <div className="task-item" key={lesson.slug}>
              <div>
                <strong>{lesson.title}</strong>
                <small>{lesson.category} · {lesson.minutes} min</small>
              </div>
              <Link className="text-link" href={`/lessons/${lesson.slug}`}>Start</Link>
            </div>
          ))}
        </div>
      </div>

      <div className="card">
        <span className="eyebrow">Practice sets</span>
        <div className="task-list" style={{ marginTop: 14 }}>
          {practiceSets.map((set) => (
            <div className="task-item" key={set.slug}>
              <div>
                <strong>{set.title}</strong>
                <small>{set.questions.length} questions</small>
              </div>
              <Link className="text-link" href="/practice">Practise</Link>
            </div>
          ))}
        </div>
      </div>

      <div className="card danger-zone">
        <span className="eyebrow">Demo controls</span>
        <p className="muted">Clear local demo login, enrollments, lesson completions, and quiz results.</p>
        <button className="button-secondary" onClick={resetDemo}>Reset demo data</button>
      </div>
    </div>
  );
}
