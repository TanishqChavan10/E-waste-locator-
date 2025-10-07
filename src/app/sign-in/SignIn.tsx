"use client";
import { useEffect } from "react";

export default function Signin() {
  useEffect(() => {
    if (typeof window !== "undefined") window.location.href = "/";
  }, []);

  return null;
}
