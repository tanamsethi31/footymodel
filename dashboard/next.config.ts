import type { NextConfig } from "next";
import { copyFileSync, existsSync, mkdirSync } from "node:fs";

const snapshotFiles = [
  "fixture_calendar.json", "upcoming_fixtures.json", "upcoming_watchlist.json",
  "live_player_props.csv", "live_recommendations.csv", "match_detail.jsonl",
  "graded_results.csv", "graded_props_fixtures.csv", "graded_props_players.csv",
  "paper_props_bankroll.json", "paper_bankroll_bets.csv", "kelly_simulation.csv",
];

// Keep a server-only copy for builds with access to the repository root.
if (process.env.VERCEL === "1") {
  mkdirSync("data/snapshot", { recursive: true });
  for (const file of snapshotFiles) {
    const source = `../data/processed/${file}`;
    if (existsSync(source)) copyFileSync(source, `data/snapshot/${file}`);
  }
}

const nextConfig: NextConfig = {
  outputFileTracingIncludes: { "/": ["./data/snapshot/*"] },
};

export default nextConfig;
