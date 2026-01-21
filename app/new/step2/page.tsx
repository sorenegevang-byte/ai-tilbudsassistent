"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function Step2Page() {
  const router = useRouter();

  useEffect(() => {
    // MVP: Simuler AI behandling i 2 sekunder
    const timer = setTimeout(() => {
      router.push("/new/step3");
    }, 2000);

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <div className="min-h-screen bg-neutral-950 text-white flex items-center justify-center">
      <div className="text-center space-y-4">
        
        {/* Spinner */}
        <div className="w-12 h-12 border-4 border-neutral-700 border-t-green-500 rounded-full animate-spin mx-auto"></div>

        <h1 className="text-xl font-semibold">AI analyserer projektet…</h1>
        <p className="text-neutral-400">Dette tager normalt kun et øjeblik.</p>
      </div>
    </div>
  );
}
