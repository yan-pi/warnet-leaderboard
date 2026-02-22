const TEAM_COLORS: Readonly<Record<string, string>> = {
  aqua: "#00d4ff",
  blue: "#3b82f6",
  coffee: "#8b6f47",
  emerald: "#10b981",
  mint: "#34d399",
  navy: "#1e3a5f",
  olive: "#808000",
  orange: "#f97316",
  purple: "#a855f7",
  rust: "#b7410e",
  sapphire: "#0f52ba",
  silver: "#c0c0c0",
  yellow: "#eab308",
};

export function getTeamColor(teamName: string): string {
  return TEAM_COLORS[teamName] ?? "#6b7280";
}
