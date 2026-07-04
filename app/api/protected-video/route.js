import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { lessons, courseMap } from "@/lib/content";

export const runtime = "nodejs";

function jsonError(message, status = 400, details = {}) {
  return NextResponse.json({ error: message, ...details }, { status });
}

function hasSupabaseServerConfig() {
  return Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY);
}

function hasVdoCipherConfig() {
  return Boolean(process.env.VDOCIPHER_API_SECRET);
}

function makeWatermark({ studentName, studentEmail }) {
  const identity = [studentName, studentEmail].filter(Boolean).join(" | ") || "dMAT Student";
  return JSON.stringify([
    {
      type: "rtext",
      text: identity,
      alpha: "0.28",
      color: "0xFFFFFF",
      size: "15",
      interval: "5000",
      skip: "12000"
    }
  ]);
}

async function verifySupabaseEnrollment({ request, lesson }) {
  const authHeader = request.headers.get("authorization") || "";
  const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7) : "";
  if (!token) return { ok: false, reason: "Missing Supabase access token." };

  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.SUPABASE_SERVICE_ROLE_KEY,
    { auth: { autoRefreshToken: false, persistSession: false } }
  );

  const { data: userData, error: userError } = await supabase.auth.getUser(token);
  if (userError || !userData?.user) return { ok: false, reason: "Invalid Supabase session." };

  const userId = userData.user.id;
  const { data, error } = await supabase
    .from("enrollments")
    .select("course_slug,status")
    .eq("user_id", userId)
    .eq("status", "active")
    .in("course_slug", [lesson.courseSlug, "complete-bundle"])
    .limit(1);

  if (error) return { ok: false, reason: "Could not verify enrollment." };
  if (!data?.length) return { ok: false, reason: "No active enrollment for this lesson." };

  return { ok: true, user: userData.user };
}

async function canWatchLesson({ request, lesson, demoAuthorized }) {
  if (lesson.isFree) return { ok: true, mode: "free-preview" };

  if (hasSupabaseServerConfig()) {
    const result = await verifySupabaseEnrollment({ request, lesson });
    if (result.ok) return { ok: true, mode: "supabase", user: result.user };
    return result;
  }

  const demoVideoAccessEnabled = process.env.DEMO_VIDEO_ACCESS_ENABLED !== "false";
  if (demoVideoAccessEnabled && demoAuthorized === true) {
    return { ok: true, mode: "demo-localstorage" };
  }

  return {
    ok: false,
    reason: "Paid video access requires Supabase Auth + database enrollment in production, or DEMO_VIDEO_ACCESS_ENABLED=true for local demo testing."
  };
}

export async function POST(request) {
  try {
    const body = await request.json();
    const lessonSlug = body.lessonSlug;
    const lesson = lessons.find((item) => item.slug === lessonSlug);

    if (!lesson) return jsonError("Lesson not found.", 404);

    if (lesson.videoProvider !== "vdocipher") {
      return jsonError("This lesson is not configured for VdoCipher protected playback.", 400, {
        provider: lesson.videoProvider || "embed"
      });
    }

    if (!lesson.videoId || lesson.videoId.includes("YOUR_")) {
      return jsonError("Missing VdoCipher video ID. Add videoId to this lesson in lib/content.js.", 400);
    }

    const access = await canWatchLesson({
      request,
      lesson,
      demoAuthorized: body.demoAuthorized === true
    });

    if (!access.ok) {
      return jsonError(access.reason || "You are not allowed to watch this lesson.", 403);
    }

    if (!hasVdoCipherConfig()) {
      return jsonError("VDOCIPHER_API_SECRET is not configured in environment variables.", 501);
    }

    const ttl = Number(process.env.VDOCIPHER_OTP_TTL_SECONDS || 300);
    const shouldWatermark = process.env.VDOCIPHER_WATERMARK_ENABLED !== "false";

    const studentName = body.studentName || access.user?.user_metadata?.full_name || "dMAT Student";
    const studentEmail = body.studentEmail || access.user?.email || "student@example.com";

    const requestBody = { ttl };
    if (shouldWatermark) {
      requestBody.annotate = makeWatermark({ studentName, studentEmail });
    }

    const response = await fetch(`https://dev.vdocipher.com/api/videos/${encodeURIComponent(lesson.videoId)}/otp`, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        Authorization: `Apisecret ${process.env.VDOCIPHER_API_SECRET}`
      },
      body: JSON.stringify(requestBody),
      cache: "no-store"
    });

    const data = await response.json().catch(() => ({}));
    if (!response.ok || !data.otp || !data.playbackInfo) {
      return jsonError("VdoCipher OTP generation failed.", 502, {
        providerStatus: response.status,
        providerMessage: data?.message || data?.error || "No details returned by provider."
      });
    }

    const embedUrl = `https://player.vdocipher.com/v2/?otp=${encodeURIComponent(data.otp)}&playbackInfo=${encodeURIComponent(data.playbackInfo)}`;

    return NextResponse.json({
      provider: "vdocipher",
      embedUrl,
      expiresIn: ttl,
      accessMode: access.mode,
      course: courseMap[lesson.courseSlug]?.title || lesson.courseSlug
    });
  } catch (error) {
    return jsonError(error.message || "Protected video request failed.", 500);
  }
}
