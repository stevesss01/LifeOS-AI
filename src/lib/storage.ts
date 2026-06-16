export const saveMission = (
  mission: string,
  report: any
) => {
  const existing =
    JSON.parse(
      localStorage.getItem("lifeos-history") || "[]"
    );

  existing.unshift({
    mission,
    report,
    date: new Date().toISOString(),
  });

  localStorage.setItem(
    "lifeos-history",
    JSON.stringify(existing)
  );
};