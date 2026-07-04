"use client";

import ProtectedVideoPlayer from "./ProtectedVideoPlayer";
import LessonActions from "./LessonActions";
import { useAuth } from "./AuthProvider";

export default function LessonViewerClient({ lesson, courseTitle }) {
  const { ready, hasEnrollment } = useAuth();
  const unlocked = lesson.isFree || (ready && hasEnrollment(lesson.courseSlug));

  return (
    <>
      {unlocked ? (
        <ProtectedVideoPlayer lesson={lesson} unlocked={unlocked} />
      ) : (
        <div className="video-placeholder locked-video">
          <strong>Locked paid video</strong>
          <p>Enroll in the course to watch this lesson. Free preview lessons remain visible without payment.</p>
        </div>
      )}

      <div className="lesson-meta-strip">
        <span className="pill">{lesson.difficulty}</span>
        <span className="pill">{courseTitle}</span>
        <span className="pill">{lesson.minutes} min</span>
      </div>

      <span className="eyebrow">Objectives</span>
      <ul className="check-list">
        {lesson.objectives.map((objective) => <li key={objective}>{objective}</li>)}
      </ul>

      {unlocked ? (
        <>
          <h2>Explanation</h2>
          {lesson.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}

          <h2>Practice drills</h2>
          <ul className="check-list">
            {lesson.drills.map((drill) => <li key={drill}>{drill}</li>)}
          </ul>
        </>
      ) : (
        <div className="locked-box" style={{ marginTop: 24 }}>
          <strong>Lesson notes are locked.</strong>
          <p className="muted">The title, summary, and objectives are visible as a preview. Full explanation, video, and drills unlock after enrollment.</p>
        </div>
      )}

      <LessonActions lesson={lesson} />
    </>
  );
}
