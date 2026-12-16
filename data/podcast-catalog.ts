export type PodcastEpisode = { title: string; date?: string; duration?: string; note?: string };

export const podcastEpisodes: PodcastEpisode[] = [
  { title: "Episode 0-1 scratch — Japanese learning for beginners", date: "20 Oct 2026", duration: "14 min" },
  { title: "Episode 0 — Japan Green Tea Time", date: "20 Oct 2026", duration: "11 min" },
  { title: "Episode 1 — Food / Tabemono (Day 1)", date: "25 Oct 2026", duration: "12 min" },
  { title: "Day 6 — Tourism / Ryokousuru + Day 8 tourism", date: "31 Oct 2026", duration: "11 min", note: "One episode listed for both tourism themes." },
  { title: "Introduction and greetings", date: "31 Oct 2026", duration: "7 min" },
  { title: "Colors and Weather — Mizuiro no Ame theme song", date: "31 Oct 2026", duration: "7 min" },
  { title: "Kazoku — Family", date: "1 Nov 2026" },
  { title: "A side episode — Ongoing podcast", date: "11 Nov 2026" },
  { title: "Day 3 — Asagohan to Pan", date: "14 Nov 2026", duration: "8 min" },
  { title: "Day 4 — Konbini to Okashi", date: "15 Nov 2026" },
  { title: "Day 5 — Karaoke to Uta", date: "15 Nov 2026" },
  { title: "Day 2 — Drinks / Nomimono", date: "17 Nov 2026" },
  { title: "Day 6 — Tohoku", date: "17 Nov 2026" },
  { title: "Day 7 — Fujisan", date: "17 Nov 2026" },
  { title: "Day 8 — Owarai / Kansai", date: "17 Nov 2026", note: "The public episode catalogue uses this combined title; confirm whether it belongs to the tourism or comedy lesson before assigning it." },
  { title: "Day 9 — Kanji", date: "17 Nov 2026" },
  { title: "Day 10 — Reigi (ayamaru)", date: "17 Nov 2026" },
  { title: "Shodō — plus aiueo, months and dates", date: "17 Nov 2026" },
  { title: "Continuous episode — months, dates and more", date: "17 Nov 2026" },
  { title: "Day 12 — Trains / Densha", date: "17 Nov 2026" },
];

export const confirmedPodcastByDay: Record<number, string> = {
  1: "Episode 1 — Food / Tabemono (Day 1)",
  2: "Day 2 — Drinks / Nomimono",
  3: "Day 3 — Asagohan to Pan",
  4: "Day 4 — Konbini to Okashi",
  5: "Day 5 — Karaoke to Uta",
  6: "Day 6 — Tohoku",
  7: "Day 7 — Fujisan",
  9: "Day 9 — Kanji",
  10: "Day 10 — Reigi (ayamaru)",
  12: "Day 12 — Trains / Densha",
};
