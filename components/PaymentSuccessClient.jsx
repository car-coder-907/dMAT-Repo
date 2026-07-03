"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useAuth } from "./AuthProvider";
import { courseMap } from "@/lib/content";

export default function PaymentSuccessClient() {
  const searchParams = useSearchParams();
  const courseSlug = searchParams.get("course") || "complete-bundle";
  const demo = searchParams.get("demo") === "1";
  const { enroll } = useAuth();
  const course = courseMap[courseSlug];

  useEffect(() => {
    enroll(courseSlug);
  }, [courseSlug, enroll]);

  return (
    <div className="card center-card">
      <span className="eyebrow">Payment success</span>
      <h1>{course?.title || "Course"} unlocked</h1>
      <p className="muted">
        {demo ? "Demo checkout mode was used because Stripe keys are not configured yet." : "Stripe returned success. In production, use a webhook to unlock access in your database."}
      </p>
      <div className="action-row" style={{ justifyContent: "center" }}>
        <Link className="button" href="/dashboard">Go to dashboard</Link>
        {course?.slug ? <Link className="button-secondary" href={`/courses/${course.slug}`}>Open course</Link> : null}
      </div>
    </div>
  );
}
