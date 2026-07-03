"use client";

import Link from "next/link";
import { lessonMap } from "@/lib/content";
import { useAuth } from "./AuthProvider";
import AccessBadge from "./AccessBadge";
import CheckoutButton from "./CheckoutButton";

export default function CourseModulesClient({ course }) {
  const { ready, hasEnrollment } = useAuth();
  const unlocked = ready && hasEnrollment(course.slug);

  return (
    <div className="course-modules">
      <div className="card course-access-card">
        <span className="eyebrow">Access</span>
        <h3>{unlocked ? "Course unlocked" : "Free preview + paid modules"}</h3>
        <p className="muted">
          {unlocked ? "You can open every module in this course." : "Preview the free lessons first. Paid lessons unlock after checkout."}
        </p>
        {!unlocked ? <CheckoutButton courseSlug={course.slug}>Enroll in {course.title}</CheckoutButton> : <Link className="button" href="/dashboard">Go to dashboard</Link>}
      </div>

      {course.modules.map((module, index) => {
        const moduleUnlocked = module.free || unlocked;
        return (
          <div className="card" key={module.title}>
            <div className="module-heading">
              <div>
                <span className="eyebrow">Module {index + 1}</span>
                <h3>{module.title}</h3>
              </div>
              <AccessBadge free={module.free} unlocked={moduleUnlocked} />
            </div>
            <p className="muted">{module.summary}</p>
            <div className="task-list" style={{ marginTop: 16 }}>
              {module.lessons.map((slug) => {
                const lesson = lessonMap[slug];
                return (
                  <div className="task-item" key={slug}>
                    <div>
                      <strong>{lesson?.title || slug}</strong>
                      <small>{lesson?.minutes || 15} min · {lesson?.difficulty || "Lesson"}</small>
                    </div>
                    <Link className="text-link" href={`/lessons/${slug}`}>{moduleUnlocked ? "Open" : "Preview lock"}</Link>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
