export type PodcastQuestion = {
  prompt: string;
  options: string[];
  answer: string;
  explanation: string;
  evidence: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
};

export type PodcastAssessment = {
  episodeTitle: string;
  transcriptStatus: 'awaiting_transcript' | 'editorial_review' | 'ready';
  transcriptSource?: string;
  reviewedAt?: string;
  questions: PodcastQuestion[];
};

// Do not populate a question until it has been checked against the actual
// episode transcript/audio. This keeps lesson vocabulary exercises separate
// from verified listening-comprehension assessment.
export const podcastAssessments: Partial<Record<number, PodcastAssessment>> = {
  1: { episodeTitle: 'Episode 1 — Food / Tabemono', transcriptStatus: 'awaiting_transcript', questions: [] },
  2: { episodeTitle: 'Day 2 — Drinks / Nomimono', transcriptStatus: 'awaiting_transcript', questions: [] },
  3: { episodeTitle: 'Day 3 — Asagohan to Pan', transcriptStatus: 'awaiting_transcript', questions: [] },
  4: { episodeTitle: 'Day 4 — Konbini to Okashi', transcriptStatus: 'awaiting_transcript', questions: [] },
  5: { episodeTitle: 'Day 5 — Karaoke to Uta', transcriptStatus: 'awaiting_transcript', questions: [] },
  6: { episodeTitle: 'Day 6 — Tōhoku', transcriptStatus: 'awaiting_transcript', questions: [] },
  7: { episodeTitle: 'Day 7 — Fujisan', transcriptStatus: 'awaiting_transcript', questions: [] },
  9: { episodeTitle: 'Day 9 — Kanji', transcriptStatus: 'awaiting_transcript', questions: [] },
  10: { episodeTitle: 'Day 10 — Reigi', transcriptStatus: 'awaiting_transcript', questions: [] },
  12: { episodeTitle: 'Day 12 — Trains / Densha', transcriptStatus: 'awaiting_transcript', questions: [] },
};
