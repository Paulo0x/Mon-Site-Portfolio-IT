import Link from 'next/link';
import { getAllPosts } from '@/lib/blog';
import { CATEGORIES } from '@/types/blog';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Blog - Tutoriels IT',
  description:
    'Tutoriels et guides sur l\'IT Support, Administration Système, Réseaux et Cybersécurité',
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-4">Tous les Tutoriels</h1>
        <p className="text-text-secondary-light dark:text-text-secondary-dark mb-12">
          {posts.length} tutoriel{posts.length > 1 ? 's' : ''} disponible
          {posts.length > 1 ? 's' : ''}
        </p>

        {/* Categories Filter */}
        <div className="flex flex-wrap gap-3 mb-12">
          <Link
            href="/blog"
            className="px-4 py-2 rounded-lg border-2 border-primary-light dark:border-primary-dark text-primary-light dark:text-primary-dark font-medium hover:bg-primary-light hover:text-white dark:hover:bg-primary-dark transition-colors"
          >
            Tous
          </Link>
          {Object.values(CATEGORIES).map((category) => (
            <Link
              key={category.id}
              href={`/blog?category=${category.id}`}
              className="px-4 py-2 rounded-lg border-2 border-slate-200 dark:border-slate-700 font-medium hover:border-primary-light dark:hover:border-primary-dark transition-colors"
            >
              {category.icon} {category.name}
            </Link>
          ))}
        </div>

        {/* Posts List */}
        <div className="space-y-8">
          {posts.map((post) => (
            <article
              key={post.slug}
              className="pb-8 border-b border-slate-200 dark:border-slate-800 last:border-0"
            >
              <Link href={`/blog/${post.slug}`} className="group">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-sm px-3 py-1 rounded-full bg-primary-light/10 dark:bg-primary-dark/10 text-primary-light dark:text-primary-dark font-medium">
                    {CATEGORIES[post.category].icon}{' '}
                    {CATEGORIES[post.category].name}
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

                <h2 className="text-2xl font-bold mb-3 group-hover:text-primary-light dark:group-hover:text-primary-dark transition-colors">
                  {post.title}
                </h2>

                <p className="text-text-secondary-light dark:text-text-secondary-dark mb-4">
                  {post.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-text-secondary-light dark:text-text-secondary-dark"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </Link>
            </article>
          ))}
        </div>

        {posts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-text-secondary-light dark:text-text-secondary-dark">
              Aucun tutoriel disponible pour le moment. Revenez bientôt !
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
