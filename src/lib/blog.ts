import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import readingTime from 'reading-time';
import type { BlogPost, BlogPostMetadata, Category } from '@/types/blog';

const contentDirectory = path.join(process.cwd(), 'src/content/blog');

/**
 * Get all blog posts from all categories
 */
export function getAllPosts(): BlogPostMetadata[] {
  const categories: Category[] = ['support-it', 'admin-systeme', 'reseaux', 'cybersecurite'];
  const allPosts: BlogPostMetadata[] = [];

  categories.forEach((category) => {
    const categoryPath = path.join(contentDirectory, category);

    if (!fs.existsSync(categoryPath)) {
      return;
    }

    const files = fs.readdirSync(categoryPath);

    files.forEach((filename) => {
      if (!filename.endsWith('.md')) return;

      const slug = filename.replace(/\.md$/, '');
      const fullPath = path.join(categoryPath, filename);
      const fileContents = fs.readFileSync(fullPath, 'utf8');
      const { data, content } = matter(fileContents);

      const stats = readingTime(content);
      const excerpt = content.substring(0, 200).replace(/\n/g, ' ').trim() + '...';

      allPosts.push({
        slug,
        title: data.title,
        date: data.date,
        category: category as Category,
        tags: data.tags || [],
        description: data.description || excerpt,
        featured: data.featured || false,
        readingTime: stats.text,
        excerpt,
      });
    });
  });

  // Sort by date, newest first
  return allPosts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

/**
 * Get a single blog post by slug
 */
export function getPostBySlug(slug: string): BlogPost | null {
  const categories: Category[] = ['support-it', 'admin-systeme', 'reseaux', 'cybersecurite'];

  for (const category of categories) {
    const fullPath = path.join(contentDirectory, category, `${slug}.md`);

    if (fs.existsSync(fullPath)) {
      const fileContents = fs.readFileSync(fullPath, 'utf8');
      const { data, content } = matter(fileContents);
      const stats = readingTime(content);

      return {
        slug,
        title: data.title,
        date: data.date,
        category: category as Category,
        tags: data.tags || [],
        description: data.description || '',
        content,
        featured: data.featured || false,
        readingTime: stats.text,
      };
    }
  }

  return null;
}

/**
 * Get all posts from a specific category
 */
export function getPostsByCategory(category: Category): BlogPostMetadata[] {
  const allPosts = getAllPosts();
  return allPosts.filter((post) => post.category === category);
}

/**
 * Get all posts with a specific tag
 */
export function getPostsByTag(tag: string): BlogPostMetadata[] {
  const allPosts = getAllPosts();
  return allPosts.filter((post) => post.tags.includes(tag));
}

/**
 * Get all unique categories that have posts
 */
export function getAllCategories(): Category[] {
  const categories: Category[] = ['support-it', 'admin-systeme', 'reseaux', 'cybersecurite'];
  return categories.filter((category) => {
    const categoryPath = path.join(contentDirectory, category);
    return fs.existsSync(categoryPath) && fs.readdirSync(categoryPath).some(f => f.endsWith('.md'));
  });
}

/**
 * Get all unique tags from all posts
 */
export function getAllTags(): string[] {
  const allPosts = getAllPosts();
  const tagSet = new Set<string>();

  allPosts.forEach((post) => {
    post.tags.forEach((tag) => tagSet.add(tag));
  });

  return Array.from(tagSet).sort();
}

/**
 * Get featured posts
 */
export function getFeaturedPosts(): BlogPostMetadata[] {
  const allPosts = getAllPosts();
  return allPosts.filter((post) => post.featured);
}
