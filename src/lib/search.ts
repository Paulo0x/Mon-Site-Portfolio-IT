import { getAllPosts } from './blog';

export interface SearchIndex {
  slug: string;
  title: string;
  description: string;
  category: string;
  tags: string;
}

/**
 * Build search index from all blog posts
 */
export function buildSearchIndex(): SearchIndex[] {
  const posts = getAllPosts();

  return posts.map((post) => ({
    slug: post.slug,
    title: post.title,
    description: post.description,
    category: post.category,
    tags: post.tags.join(' '),
  }));
}
