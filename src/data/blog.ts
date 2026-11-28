// Blog ("Learn About Detailing"). Post metadata lives in posts.json, and each post body is
// an HTML file in src/content/blog/<slug>.html. To add a post: add an entry to posts.json
// and a matching .html file. `image` is a key from src/data/photos.ts.
import postsJson from './posts.json';
import { photos } from './photos';

export type Post = {
  slug: string; title: string; description: string; category: string; headline: string;
  intro: string; date: string; readMin: number | null; image: keyof typeof photos; imageAlt: string;
};

const bodies = import.meta.glob('../content/blog/*.html', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;

export const posts = (postsJson as Post[]).map((p) => ({
  ...p,
  photo: photos[p.image],
  body: bodies[`../content/blog/${p.slug}.html`] ?? '',
}));

export const fmtDate = (d: string) =>
  new Date(d + 'T12:00:00').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
