"use client";
import { useEffect } from "react";

export default function Page() {
  useEffect(() => {
    // recycle pages removed — redirect to home
    if (typeof window !== "undefined") window.location.href = "/";
  }, []);

  return null;
}
