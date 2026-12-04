"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function HomePage() {
  const router = useRouter();

  useEffect(() => {
    const saved = localStorage.getItem("tech_office_mvp_user");
    router.replace(saved ? "/dashboard" : "/login");
  }, [router]);

  return (
    <div className="min-h-screen bg-[#050814] flex items-center justify-center">
      <div className="w-10 h-10 rounded-full border-2 border-sky-400/30 border-t-sky-400 animate-spin" />
    </div>
  );
}