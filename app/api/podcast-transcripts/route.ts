import { NextResponse } from 'next/server';

export const runtime = 'nodejs';
export const revalidate = 3600;

const FEED_URL = 'https://www.spreaker.com/show/7078992/episodes/feed';

// Only episodes with an editorially confirmed theme match are exposed here.
// Day 8 remains intentionally unassigned because the public catalogue title
// combines Owarai and Kansai and needs the owner's confirmation.
const episodeByDay: Record<number, string> = {
  1: 'Episode-1 Food/tabemono',
  2: 'Day2- Drinks/Nomimono',
  3: 'Day 3- Asagohan to pan',
  4: 'Day 4- Konbini to Okashi',
  5: 'Day 5- Karaoke to Uta',
  6: 'Day 6-Tohoku',
  7: 'Day 7-Fujisan',
  9: 'Day 9-Kanji',
  10: 'Day 10- Reigi',
  12: 'Day 12- Trains/densha',
};

function decodeXml(value: string) {
  return value
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"').replace(/&apos;/g, "'");
}

function tagValue(xml: string, tag: string) {
  const match = xml.match(new RegExp(`<(?:[\\w-]+:)?${tag}\\b[^>]*>([\\s\\S]*?)<\\/(?:[\\w-]+:)?${tag}>`, 'i'));
  return match ? decodeXml(match[1].trim()) : '';
}

function transcriptAttributes(item: string) {
  const match = item.match(/<podcast:transcript\b([^>]*?)\/?\s*>/i);
  if (!match) return null;
  const attributes: Record<string, string> = {};
  for (const part of match[1].matchAll(/([\w:-]+)\s*=\s*["']([^"']*)["']/g)) {
    attributes[part[1].toLowerCase()] = decodeXml(part[2]);
  }
  if (!attributes.url || !attributes.url.startsWith('https://')) return null;
  return {
    url: attributes.url,
    type: attributes.type ?? 'unknown',
    language: attributes.language ?? 'unspecified',
  };
}

export async function GET(request: Request) {
  const url = new URL(request.url);
  const day = Number(url.searchParams.get('day'));
  if (!Number.isInteger(day) || day < 1 || day > 28) {
    return NextResponse.json({ error: 'A valid lesson day from 1 to 28 is required.' }, { status: 400 });
  }
  const expectedTitle = episodeByDay[day];
  if (!expectedTitle) {
    return NextResponse.json({
      day, status: 'unmatched',
      message: 'This lesson has no confirmed podcast episode match yet.',
      transcript: null,
    });
  }

  try {
    const response = await fetch(FEED_URL, {
      headers: { accept: 'application/rss+xml, application/xml, text/xml' },
      next: { revalidate: 3600 },
    });
    if (!response.ok) throw new Error(`Spreaker feed returned ${response.status}`);
    const xml = await response.text();
    const items = [...xml.matchAll(/<item\b[^>]*>([\s\S]*?)<\/item>/gi)].map(match => match[1]);
    const item = items.find(candidate => tagValue(candidate, 'title').toLowerCase().includes(expectedTitle.toLowerCase()));
    if (!item) {
      return NextResponse.json({
        day, status: 'episode_not_found', expectedTitle, transcript: null,
        message: 'The matched episode was not found in the current public RSS feed.',
      });
    }
    const title = tagValue(item, 'title');
    const episodeLink = tagValue(item, 'link');
    const transcript = transcriptAttributes(item);
    return NextResponse.json({
      day, status: transcript ? 'transcript_link_found' : 'transcript_not_published',
      title, episodeLink, transcript,
      message: transcript
        ? 'A transcript link is published in the episode RSS metadata. The transcript still needs editorial review before quiz questions are approved.'
        : 'No podcast:transcript link is currently published for this episode in the RSS feed.',
    });
  } catch {
    return NextResponse.json({
      day, status: 'feed_unavailable', expectedTitle, transcript: null,
      message: 'The podcast feed could not be checked right now. No transcript-based questions have been assumed.',
    }, { status: 503 });
  }
}
