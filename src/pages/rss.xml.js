import rss from '@astrojs/rss';
import { site } from '../config';
import { getPublishedPosts } from '../lib/posts';

export async function GET() {
  const posts = await getPublishedPosts();

  return rss({
    title: 'intenzi.dev',
    description: 'notes on bots, small tools, static sites and games.',
    site,
    items: posts.map((post) => ({
      title: post.title,
      description: post.description,
      pubDate: post.date,
      link: `/blog/${post.slug}/`,
    })),
  });
}
