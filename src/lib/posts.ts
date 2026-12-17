import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = {
  slug: string;
  title: string;
  description: string;
  date: Date;
  tags: string[];
  minutes: number;
  entry: CollectionEntry<'blog'>;
};

export async function getPublishedPosts(): Promise<Post[]> {
  const entries = await getCollection('blog', ({ data }) => !data.draft);

  return entries
    .map((entry) => {
      const body = entry.body ?? '';
      const trimmed = body.trim();
      const words = trimmed ? trimmed.split(/\s+/).length : 0;

      return {
        slug: entry.id,
        title: entry.data.title,
        description: entry.data.description,
        date: entry.data.date,
        tags: entry.data.tags ?? [],
        minutes: Math.max(1, Math.ceil(words / 200)),
        entry,
      };
    })
    .sort((a, b) => b.date.getTime() - a.date.getTime());
}
