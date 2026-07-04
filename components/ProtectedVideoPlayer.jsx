"use client";

import { useEffect, useState } from "react";
import VideoPlayer from "./VideoPlayer";
import { useAuth } from "./AuthProvider";

export default function ProtectedVideoPlayer({ lesson, unlocked }) {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [embedUrl, setEmbedUrl] = useState("");
  const [error, setError] = useState("");
  const [accessMode, setAccessMode] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function loadProtectedVideo() {
      if (!unlocked || lesson.videoProvider !== "vdocipher") return;
      setLoading(true);
      setError("");

      try {
        const response = await fetch("/api/protected-video", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            lessonSlug: lesson.slug,
            demoAuthorized: unlocked,
            studentName: user?.name,
            studentEmail: user?.email
          })
        });
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || "Could not unlock video.");
        if (!cancelled) {
          setEmbedUrl(data.embedUrl);
          setAccessMode(data.accessMode || "protected");
        }
      } catch (err) {
        if (!cancelled) setError(err.message || "Could not unlock video.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadProtectedVideo();
    return () => {
      cancelled = true;
    };
  }, [lesson, unlocked, user?.name, user?.email]);

  if (lesson.videoProvider !== "vdocipher") {
    return <VideoPlayer url={lesson.videoUrl} title={lesson.title} provider={lesson.videoProvider || "embed"} />;
  }

  if (loading) {
    return (
      <div className="video-placeholder protected-video-state">
        <strong>Preparing protected video...</strong>
        <p>Creating a temporary playback token for this lesson.</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="video-placeholder protected-video-state error-state">
        <strong>Protected video is not ready</strong>
        <p>{error}</p>
        <p className="muted">For VdoCipher lessons, add a real videoId in <code>lib/content.js</code> and add <code>VDOCIPHER_API_SECRET</code> in Vercel Environment Variables.</p>
      </div>
    );
  }

  return (
    <>
      <VideoPlayer url={embedUrl} title={lesson.title} provider="vdocipher" />
      {accessMode ? <p className="video-security-note">Protected stream issued via {accessMode}. Links are temporary and watermarked when VdoCipher watermarking is enabled.</p> : null}
    </>
  );
}
