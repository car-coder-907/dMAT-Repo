"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";

const AuthContext = createContext(null);
const USER_KEY = "dmat_demo_user";
const ENROLLMENTS_KEY = "dmat_enrollments";
const COMPLETED_KEY = "dmat_completed_lessons";

function readJson(key, fallback) {
  if (typeof window === "undefined") return fallback;
  try {
    const value = window.localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key, value) {
  if (typeof window !== "undefined") {
    window.localStorage.setItem(key, JSON.stringify(value));
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [enrollments, setEnrollments] = useState([]);
  const [completedLessons, setCompletedLessons] = useState([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setUser(readJson(USER_KEY, null));
    setEnrollments(readJson(ENROLLMENTS_KEY, []));
    setCompletedLessons(readJson(COMPLETED_KEY, []));
    setReady(true);
  }, []);

  const login = ({ name, email }) => {
    const nextUser = {
      name: name?.trim() || "dMAT Student",
      email: email?.trim() || "student@example.com",
      createdAt: new Date().toISOString()
    };
    setUser(nextUser);
    writeJson(USER_KEY, nextUser);
  };

  const logout = () => {
    setUser(null);
    writeJson(USER_KEY, null);
  };

  const enroll = (courseSlug) => {
    setEnrollments((current) => {
      const next = current.includes(courseSlug) ? current : [...current, courseSlug];
      writeJson(ENROLLMENTS_KEY, next);
      return next;
    });
  };

  const completeLesson = (slug) => {
    setCompletedLessons((current) => {
      const next = current.includes(slug) ? current : [...current, slug];
      writeJson(COMPLETED_KEY, next);
      return next;
    });
  };

  const resetDemo = () => {
    setUser(null);
    setEnrollments([]);
    setCompletedLessons([]);
    writeJson(USER_KEY, null);
    writeJson(ENROLLMENTS_KEY, []);
    writeJson(COMPLETED_KEY, []);
    if (typeof window !== "undefined") {
      window.localStorage.removeItem("dmat_quiz_results");
    }
  };

  const value = useMemo(() => ({
    ready,
    user,
    enrollments,
    completedLessons,
    isLoggedIn: Boolean(user),
    hasEnrollment: (courseSlug) => enrollments.includes(courseSlug) || enrollments.includes("complete-bundle"),
    login,
    logout,
    enroll,
    completeLesson,
    resetDemo
  }), [ready, user, enrollments, completedLessons]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside AuthProvider");
  return context;
}
