"use client";

import { useEffect, useState } from "react";

export default function AutopilotPage() {
  const [profile, setProfile] = useState<any>(null);

  useEffect(() => {
    const data = JSON.parse(
      localStorage.getItem("lifeos_profile") || "{}"
    );

    setProfile(data);
  }, []);

  return (
    <main className="text-white">
      <h1 className="text-4xl md:text-6xl font-bold mb-6">
        LifeOS Autopilot
      </h1>

      <p className="text-zinc-400 mb-8">
        AI-generated action plan based on your
        profile.
      </p>

      <div className="rounded-3xl border border-zinc-800 bg-zinc-950 p-8">

        <h2 className="text-2xl font-bold mb-6">
          Today's Mission
        </h2>

        <ul className="space-y-3">

          <li>
            ✅ Work on LifeOS AI
          </li>

          <li>
            ✅ Study AI Engineering concepts
          </li>

          <li>
            ✅ Apply for one internship
          </li>

          <li>
            ✅ Push code to GitHub
          </li>

        </ul>

      </div>

      <div className="mt-8 rounded-3xl border border-zinc-800 bg-zinc-950 p-6">

        <h2 className="text-xl font-bold mb-4">
          Profile Context
        </h2>

        <div className="space-y-2 text-zinc-300">

          <div>
            Name: {profile?.name || "User"}
          </div>

          <div>
            Role: {profile?.role || "Not Set"}
          </div>

          <div>
            Goal: {profile?.goal || "Not Set"}
          </div>

        </div>

      </div>
    </main>
  );
}