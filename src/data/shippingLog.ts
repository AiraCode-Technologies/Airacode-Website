// Sawari's real release history (from its git log). Used as proof of how often we ship.
// Update when a new minor version goes out.

export interface Release {
  version: string;
  date: string; // ISO date
  summary: string;
}

export const sawariReleases: Release[] = [
  { version: "1.14", date: "2026-11-30", summary: "Drive an SUV, a pickup or a motorbike; a fuller city; a greener Necklace Road" },
  { version: "1.13", date: "2026-11-25", summary: "50% more traffic; pedestrians only on footpaths and zebra crossings; cleaner junctions" },
  { version: "1.12", date: "2026-11-23", summary: "Feedback form, mailed through Resend" },
  { version: "1.11", date: "2026-11-23", summary: "Analytics and usage events" },
  { version: "1.10", date: "2026-11-23", summary: "Eleven answer-first driving guides" },
  { version: "1.9", date: "2026-11-20", summary: "Score card and a challenge-a-friend link" },
  { version: "1.8", date: "2026-11-20", summary: "Engine sound made of firing pulses; navigation-style voice" },
  { version: "1.7", date: "2026-11-19", summary: "Touch steering wheel with indicators beside it" },
  { version: "1.6", date: "2026-11-19", summary: "Play on phones and tablets" },
  { version: "1.5", date: "2026-11-19", summary: "Durgam Cheruvu cable bridge, lit flyovers and metro piers" },
  { version: "1.4", date: "2026-11-18", summary: "New engine, brake and tyre sounds" },
  { version: "1.3", date: "2026-11-17", summary: "Famous places and release notes" },
  { version: "1.2", date: "2026-11-17", summary: "HITEC City route rebuilt to match the real road" },
  { version: "1.1", date: "2026-11-17", summary: "HITEC City metro, a blog and new street lights" },
  { version: "1.0", date: "2026-11-13", summary: "First public release: five real Hyderabad routes" },
];

/** Every published version, including patches, up to 1.14.4 on 4 Dec 2026. */
export const sawariReleaseCount = 26;
export const sawariFirstRelease = "2026-11-13";

export const formatDate = (iso: string) =>
  new Date(iso + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
