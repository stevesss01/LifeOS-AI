"use client";

import { useEffect, useState } from "react";

export default function FuturePage() {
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
        Future Simulator
      </h1>

      <p className="text-zinc-400 mb-8">
        Simulate future outcomes based on your
        profile and mission history.
      </p>

      <div className="grid md:grid-cols-3 gap-6">

        <div className="rounded-3xl border border-zinc-800 p-6 bg-zinc-950">
          <h2 className="text-xl font-bold">
            Research Path
          </h2>

          <div className="mt-4 text-green-400">
            Success Score: 89%
          </div>

          <p className="mt-4 text-zinc-400">
            Strong alignment with your goal of
            becoming an AI Research Engineer.
          </p>
        </div>

        <div className="rounded-3xl border border-zinc-800 p-6 bg-zinc-950">
          <h2 className="text-xl font-bold">
            Startup Path
          </h2>

          <div className="mt-4 text-yellow-400">
            Success Score: 73%
          </div>

          <p className="mt-4 text-zinc-400">
            High risk, high reward path requiring
            strong execution and networking.
          </p>
        </div>

        <div className="rounded-3xl border border-zinc-800 p-6 bg-zinc-950">
          <h2 className="text-xl font-bold">
            Corporate Path
          </h2>

          <div className="mt-4 text-blue-400">
            Success Score: 81%
          </div>

          <p className="mt-4 text-zinc-400">
            Stable growth through internships and
            structured career progression.
          </p>
        </div>

      </div>

      <div className="mt-8 rounded-3xl border border-zinc-800 bg-zinc-950 p-6">
        <h2 className="text-2xl font-bold mb-4">
          Current User Profile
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