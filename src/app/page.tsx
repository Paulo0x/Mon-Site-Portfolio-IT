import Link from 'next/link';
import { getAllPosts } from '@/lib/blog';
import { CATEGORIES } from '@/types/blog';

export default function HomePage() {
  const recentPosts = getAllPosts().slice(0, 6);

  return (
    <div className="container mx-auto px-4 py-12">
      {/* Hero Section */}
      <section className="text-center mb-20">
        <h1 className="text-5xl font-bold mb-6">
          Bienvenue sur mon{' '}
          <span className="text-primary-light dark:text-primary-dark">
            Blog IT
          </span>
        </h1>
        <p className="text-xl text-text-secondary-light dark:text-text-secondary-dark max-w-3xl mx-auto mb-8">
          Je suis Paulo, étudiant en formation{' '}
          <strong>Administrateur d'Infrastructure Sécurisée</strong> chez
          O'clock. Je partage ici mes tutoriels et retours d'expérience sur
          l'IT Support, l'Administration Système, les Réseaux et la
          Cybersécurité.
        </p>
        <div className="flex gap-4 justify-center">
          <Link
            href="/blog"
            className="px-6 py-3 bg-primary-light dark:bg-primary-dark text-white rounded-lg font-medium hover:opacity-90 transition-opacity"
          >
            Voir les tutoriels
          </Link>
          <Link
            href="/about"
            className="px-6 py-3 border-2 border-primary-light dark:border-primary-dark text-primary-light dark:text-primary-dark rounded-lg font-medium hover:bg-primary-light hover:text-white dark:hover:bg-primary-dark transition-colors"
          >
            À propos de moi
          </Link>
        </div>
      </section>

      {/* Categories Section */}
      <section className="mb-20">
        <h2 className="text-3xl font-bold mb-8 text-center">
          Catégories de Tutoriels
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {Object.values(CATEGORIES).map((category) => (
            <Link
              key={category.id}
              href={`/blog?category=${category.id}`}
              className="p-6 rounded-lg border-2 border-slate-200 dark:border-slate-700 hover:border-primary-light dark:hover:border-primary-dark transition-colors"
            >
              <div className="text-4xl mb-3">{category.icon}</div>
              <h3 className="text-lg font-bold mb-2">{category.name}</h3>
              <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark">
                {category.description}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Recent Posts */}
      {recentPosts.length > 0 && (
        <section>
          <h2 className="text-3xl font-bold mb-8 text-center">
            Derniers Tutoriels
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recentPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group p-6 rounded-lg border border-slate-200 dark:border-slate-700 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xs px-2 py-1 rounded bg-primary-light/10 dark:bg-primary-dark/10 text-primary-light dark:text-primary-dark font-medium">
                    {CATEGORIES[post.category].name}
                  </span>
                  <span className="text-xs text-text-secondary-light dark:text-text-secondary-dark">
                    {post.readingTime}
                  </span>
                </div>
                <h3 className="text-xl font-bold mb-2 group-hover:text-primary-light dark:group-hover:text-primary-dark transition-colors">
                  {post.title}
                </h3>
                <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark mb-3">
                  {post.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {post.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-2 py-1 rounded bg-slate-100 dark:bg-slate-800"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link
              href="/blog"
              className="text-primary-light dark:text-primary-dark font-medium hover:underline"
            >
              Voir tous les tutoriels →
            </Link>
          </div>
        </section>
      )}
    </div>
  );
}
