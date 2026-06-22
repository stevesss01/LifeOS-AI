"use client";

import { useState, useEffect } from "react";

export default function SettingsPage() {
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [goal, setGoal] = useState("");

  useEffect(() => {
    const profile = JSON.parse(
      localStorage.getItem("lifeos_profile") || "{}"
    );

    setName(profile.name || "");
    setRole(profile.role || "");
    setGoal(profile.goal || "");
  }, []);

  function saveProfile() {
    localStorage.setItem(
      "lifeos_profile",
      JSON.stringify({
        name,
        role,
        goal,
      })
    );

    alert("Profile saved");
  }

  return (
    <main className="text-white">
      <h1 className="text-5xl font-bold mb-8">
        Settings
      </h1>

      <div className="space-y-4 max-w-xl">

        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your Name"
          className="w-full p-4 rounded-xl bg-zinc-900 border border-zinc-700"
        />

        <input
          value={role}
          onChange={(e) => setRole(e.target.value)}
          placeholder="Role"
          className="w-full p-4 rounded-xl bg-zinc-900 border border-zinc-700"
        />

        <input
          value={goal}
          onChange={(e) => setGoal(e.target.value)}
          placeholder="Goal"
          className="w-full p-4 rounded-xl bg-zinc-900 border border-zinc-700"
        />

        <button
          onClick={saveProfile}
          className="px-6 py-3 rounded-xl bg-white text-black font-semibold"
        >
          Save Profile
        </button>

      </div>
    </main>
  );
}