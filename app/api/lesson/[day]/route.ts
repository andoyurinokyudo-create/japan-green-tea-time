import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { lessonEditorial } from '../../../../data/lesson-content';
import type { Database } from '../../../../types/database';

export const dynamic = 'force-dynamic';

export async function GET(_request: Request, { params }: { params: Promise<{ day: string }> }) {
  const { day: dayValue } = await params;
  const day = Number(dayValue);
  if (!Number.isInteger(day) || day < 1 || day > 28 || !lessonEditorial[day]) {
    return NextResponse.json({ error: 'Lesson not found.' }, { status: 404 });
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !anonKey) {
    return NextResponse.json({ error: 'Member content is not configured for this Preview.' }, { status: 503 });
  }

  const cookieStore = await cookies();
  const supabase = createServerClient<Database>(url, anonKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) => cookieStore.set(name, value, options));
        } catch {
          // A read-only cookie context is acceptable for this read-only content route.
        }
      },
    },
  });

  const { data: { user } } = await supabase.auth.getUser();
  let tier = 'free';
  if (user) {
    const { data: memberships } = await supabase
      .from('jgt_memberships')
      .select('tier,status,starts_at,expires_at,created_at')
      .eq('user_id', user.id)
      .eq('status', 'active')
      .order('created_at', { ascending: false })
      .limit(5);
    const now = Date.now();
    const active = (memberships ?? [])
      .filter((membership) =>
        (!membership.starts_at || new Date(membership.starts_at).getTime() <= now) &&
        (!membership.expires_at || new Date(membership.expires_at).getTime() > now)
      )
      .sort((a, b) => {
        const aPriority = a.tier === 'complete' || a.tier === 'lifetime' ? 0 : 1;
        const bPriority = b.tier === 'complete' || b.tier === 'lifetime' ? 0 : 1;
        return aPriority - bPriority || new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
      })[0];
    if (active) tier = active.tier;
  }

  const original = lessonEditorial[day];
  let levels: Partial<typeof original.levels> = {};
  let vocabulary = original.vocabulary;
  let reflection: string | undefined = original.reflection;
  let lockedLevels: string[] = [];

  if (tier === 'complete' || tier === 'lifetime') {
    levels = original.levels;
  } else if (tier === 'beginner') {
    levels = { beginner: original.levels.beginner };
    lockedLevels = ['Intermediate', 'Advanced'];
  } else if (tier === 'intermediate') {
    levels = { intermediate: original.levels.intermediate };
    lockedLevels = ['Beginner', 'Advanced'];
  } else if (tier === 'advanced') {
    levels = { advanced: original.levels.advanced };
    lockedLevels = ['Beginner', 'Intermediate'];
  } else if (day === 1) {
    // Day 1 is the free sample lesson; all three levels are intentionally available.
    levels = original.levels;
  } else {
    vocabulary = original.vocabulary.slice(0, 2);
    reflection = undefined;
    lockedLevels = ['Beginner', 'Intermediate', 'Advanced'];
  }

  const editorial = {
    overview: original.overview,
    culturalNote: original.culturalNote,
    phrase: original.phrase,
    vocabulary,
    levels,
    ...(reflection ? { reflection } : {}),
  };

  return NextResponse.json(
    { tier, editorial, lockedLevels },
    { headers: { 'Cache-Control': 'private, no-store, max-age=0' } }
  );
}
