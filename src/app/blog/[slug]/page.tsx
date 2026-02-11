import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getAllPosts, getPostBySlug } from '@/lib/blog';
import { markdownToHtml } from '@/lib/markdown';
import { CATEGORIES } from '@/types/blog';
import type { Metadata } from 'next';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return {
      title: 'Article non trouvé',
    };
  }

  return {
    title: post.title,
    description: post.description,
    keywords: post.tags,
    authors: [{ name: 'Paulo' }],
    openGraph: {
      title: post.title,
      description: post.description,
      type: 'article',
      publishedTime: post.date,
      authors: ['Paulo'],
      tags: post.tags,
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.description,
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const htmlContent = await markdownToHtml(post.content);

  return (
    <div className="container mx-auto px-4 py-12">
      <article className="max-w-4xl mx-auto">
        {/* Back link */}
        <Link
          href="/blog"
          className="inline-flex items-center text-primary-light dark:text-primary-dark hover:underline mb-8"
        >
          ← Retour aux tutoriels
        </Link>

        {/* Post header */}
        <header className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-sm px-3 py-1 rounded-full bg-primary-light/10 dark:bg-primary-dark/10 text-primary-light dark:text-primary-dark font-medium">
              {CATEGORIES[post.category].icon} {CATEGORIES[post.category].name}
            </span>
            <span className="text-sm text-text-secondary-light dark:text-text-secondary-dark">
              {new Date(post.date).toLocaleDateString('fr-FR', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </span>
            <span className="text-sm text-text-secondary-light dark:text-text-secondary-dark">
              • {post.readingTime}
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold mb-6">{post.title}</h1>

          <p className="text-xl text-text-secondary-light dark:text-text-secondary-dark">
            {post.description}
          </p>

          <div className="flex flex-wrap gap-2 mt-6">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="text-sm px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-text-secondary-light dark:text-text-secondary-dark"
              >
                #{tag}
              </span>
            ))}
          </div>
        </header>

        {/* Post content */}
        <div
          className="prose prose-slate dark:prose-invert max-w-none prose-headings:scroll-mt-20 prose-a:text-primary-light dark:prose-a:text-primary-dark prose-code:text-sm prose-pre:bg-slate-900 dark:prose-pre:bg-slate-950"
          dangerouslySetInnerHTML={{ __html: htmlContent }}
        />

        {/* Post footer */}
        <footer className="mt-12 pt-8 border-t border-slate-200 dark:border-slate-800">
          <Link
            href="/blog"
            className="inline-flex items-center text-primary-light dark:text-primary-dark hover:underline"
          >
            ← Retour aux tutoriels
          </Link>
        </footer>
      </article>
    </div>
  );
}
