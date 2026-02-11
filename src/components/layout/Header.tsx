import Link from 'next/link';
import ThemeToggle from './ThemeToggle';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="text-xl font-bold hover:text-primary-light dark:hover:text-primary-dark transition-colors">
            Paulo<span className="text-primary-light dark:text-primary-dark">.</span>
          </Link>

          <div className="flex items-center gap-6">
            <Link
              href="/blog"
              className="text-sm font-medium hover:text-primary-light dark:hover:text-primary-dark transition-colors"
            >
              Blog
            </Link>
            <Link
              href="/portfolio"
              className="text-sm font-medium hover:text-primary-light dark:hover:text-primary-dark transition-colors"
            >
              Portfolio
            </Link>
            <Link
              href="/about"
              className="text-sm font-medium hover:text-primary-light dark:hover:text-primary-dark transition-colors"
            >
              À propos
            </Link>
            <ThemeToggle />
          </div>
        </div>
      </nav>
    </header>
  );
}
