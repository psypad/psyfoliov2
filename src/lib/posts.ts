/**
 * File-based blog. Drop a markdown file into src/posts/ and it appears
 * in the feed on the next dev run / build. Expected frontmatter:
 *
 * ---
 * title: My post title            (required — files without it are skipped)
 * date: 2026-06-14                (YYYY-MM-DD, used for sorting)
 * tag: ML / SECURITY              (category chip)
 * excerpt: One or two lines shown in the feed.
 * featured: true                  (optional — up to 3 featured posts fill the showcase)
 * kind: video                     (optional — shows VID.LOG badge instead of TXT.LOG)
 * url: https://youtube.com/...    (optional — entry links out instead of opening the reader;
 *                                  use for YouTube videos, body can be empty)
 * ---
 */

export interface Post {
  slug: string;
  title: string;
  date: string;
  tag: string;
  kind: 'post' | 'video';
  excerpt: string;
  featured: boolean;
  /** External link (e.g. a YouTube video) — entry opens this instead of the reader. */
  url?: string;
  body: string;
  readMinutes: number;
}

const files = import.meta.glob('../posts/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

function parseFrontmatter(src: string): { meta: Record<string, string>; body: string } {
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/.exec(src);
  if (!match) return { meta: {}, body: src };
  const meta: Record<string, string> = {};
  for (const line of match[1].split(/\r?\n/)) {
    const sep = line.indexOf(':');
    if (sep === -1) continue;
    meta[line.slice(0, sep).trim()] = line
      .slice(sep + 1)
      .trim()
      .replace(/^['"]|['"]$/g, '');
  }
  return { meta, body: src.slice(match[0].length) };
}

export const posts: Post[] = Object.entries(files)
  .map(([path, src]) => {
    const { meta, body } = parseFrontmatter(src);
    const words = body.split(/\s+/).filter(Boolean).length;
    return {
      slug: path.split('/').pop()!.replace(/\.md$/, ''),
      title: meta.title ?? '',
      date: meta.date ?? '1970-01-01',
      tag: meta.tag ?? 'LOG',
      kind: meta.kind === 'video' ? ('video' as const) : ('post' as const),
      excerpt: meta.excerpt ?? '',
      featured: meta.featured === 'true',
      url: meta.url || undefined,
      body,
      readMinutes: Math.max(1, Math.round(words / 200)),
    };
  })
  .filter((p) => p.title)
  .sort((a, b) => b.date.localeCompare(a.date));

const flagged = posts.filter((p) => p.featured);
/** Up to 3 posts for the featured showcase — flagged ones first, else the latest. */
export const featuredPosts = (flagged.length > 0 ? flagged : posts).slice(0, 3);

export const getPost = (slug: string): Post | undefined => posts.find((p) => p.slug === slug);
