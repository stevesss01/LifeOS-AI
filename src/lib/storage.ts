export function saveMission(
  mission: string,
  result: any
) {
  const existing = JSON.parse(
    localStorage.getItem("lifeos_history") || "[]"
  );

  existing.unshift({
    id: Date.now(),
    mission,
    result,
    createdAt: new Date().toISOString(),
  });

  localStorage.setItem(
    "lifeos_history",
    JSON.stringify(existing)
  );
}

export function getMissionHistory() {
  return JSON.parse(
    localStorage.getItem("lifeos_history") || "[]"
  );
}

export function clearMissionHistory() {
  localStorage.removeItem("lifeos_history");
}