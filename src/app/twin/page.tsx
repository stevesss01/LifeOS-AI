"use client";

import { useEffect, useState } from "react";
import { getMissionHistory } from "@/lib/storage";

export default function TwinPage() {
  const [loading, setLoading] = useState(false);
const [twin, setTwin] = useState<any>(null);
const [profile, setProfile] = useState<any>(null);
const [missionCount, setMissionCount] = useState(0);

  useEffect(() => {
  const storedProfile = JSON.parse(
    localStorage.getItem("lifeos_profile") || "{}"
  );

  setProfile(storedProfile);

  const history = getMissionHistory();
  setMissionCount(history.length);
}, []);

  async function generateTwin() {
    try {
      setLoading(true);

      const history = getMissionHistory();

      const response = await fetch("/api/twin", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          history,
        }),
      });

      const data = await response.json();

      if (data.success) {
        setTwin(data.result);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="text-white">
      <h1 className="text-4xl md:text-6xl font-bold mb-6">
        Digital Twin
      </h1>

      <div className="rounded-3xl border border-zinc-800 bg-zinc-950 p-8">
        <h2 className="text-2xl font-semibold mb-4">
           {profile?.name || "User"}
        </h2>

        <div className="space-y-2 text-zinc-300">
          <div>
            Role: {profile?.role || "Not Set"}
          </div>

          <div>
            Goal: {profile?.goal || "Not Set"}
          </div>

          <div>
  Missions Analyzed: {missionCount}
</div>
        </div>

        <button
          onClick={generateTwin}
          disabled={loading}
          className="mt-6 px-6 py-3 rounded-xl bg-white text-black font-semibold disabled:opacity-50"
        >
          {loading
            ? "Analyzing..."
            : "Generate Twin"}
        </button>
      </div>

      {twin && (
        <div className="grid md:grid-cols-2 gap-6 mt-8">

          <div className="rounded-3xl border border-zinc-800 p-6">
            <h3 className="font-bold text-xl mb-3">
              Personality
            </h3>
            <p>{twin.personality}</p>
          </div>

          <div className="rounded-3xl border border-zinc-800 p-6">
            <h3 className="font-bold text-xl mb-3">
              Next Move
            </h3>
            <p>{twin.next_move}</p>
          </div>

          <div className="rounded-3xl border border-zinc-800 p-6">
            <h3 className="font-bold text-xl mb-3">
              Strengths
            </h3>

            <ul className="space-y-2">
              {twin.strengths?.map(
                (item: string, index: number) => (
                  <li key={index}>
                    • {item}
                  </li>
                )
              )}
            </ul>
          </div>

          <div className="rounded-3xl border border-zinc-800 p-6">
            <h3 className="font-bold text-xl mb-3">
              Weaknesses
            </h3>

            <ul className="space-y-2">
              {twin.weaknesses?.map(
                (item: string, index: number) => (
                  <li key={index}>
                    • {item}
                  </li>
                )
              )}
            </ul>
          </div>

          <div className="rounded-3xl border border-zinc-800 p-6">
            <h3 className="font-bold text-xl mb-3">
              Opportunities
            </h3>

            <ul className="space-y-2">
              {twin.opportunities?.map(
                (item: string, index: number) => (
                  <li key={index}>
                    • {item}
                  </li>
                )
              )}
            </ul>
          </div>

          <div className="rounded-3xl border border-zinc-800 p-6">
            <h3 className="font-bold text-xl mb-3">
              Blind Spots
            </h3>

            <ul className="space-y-2">
              {twin.blind_spots?.map(
                (item: string, index: number) => (
                  <li key={index}>
                    • {item}
                  </li>
                )
              )}
            </ul>
          </div>

        </div>
      )}
    </main>
  );
}