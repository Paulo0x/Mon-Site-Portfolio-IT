import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Portfolio',
  description: 'Mes projets et réalisations en infrastructure IT et cybersécurité',
};

export default function PortfolioPage() {
  const projects = [
    {
      id: '1',
      title: 'Lab Active Directory',
      description:
        'Environnement de lab complet avec AD, DNS, DHCP, GPOs et gestion des utilisateurs via PowerShell',
      tags: ['Active Directory', 'PowerShell', 'Windows Server', 'Hyper-V'],
      featured: true,
    },
    {
      id: '2',
      title: 'Infrastructure VPN avec pfSense',
      description:
        'Mise en place d\'un VPN site-to-site et remote access avec pfSense, incluant le firewall et le routage',
      tags: ['pfSense', 'VPN', 'Firewall', 'Réseaux'],
      featured: true,
    },
    {
      id: '3',
      title: 'Script d\'automatisation IT',
      description:
        'Collection de scripts PowerShell et Bash pour l\'automatisation des tâches courantes d\'administration système',
      tags: ['PowerShell', 'Bash', 'Automation', 'Scripts'],
      featured: false,
    },
  ];

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-4">Portfolio</h1>
        <p className="text-xl text-text-secondary-light dark:text-text-secondary-dark mb-12">
          Découvrez mes projets et réalisations dans le domaine de l'infrastructure IT et de la cybersécurité
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project) => (
            <div
              key={project.id}
              className="p-6 rounded-lg border-2 border-slate-200 dark:border-slate-700 hover:border-primary-light dark:hover:border-primary-dark transition-colors"
            >
              {project.featured && (
                <span className="inline-block text-xs px-2 py-1 rounded bg-primary-light/10 dark:bg-primary-dark/10 text-primary-light dark:text-primary-dark font-medium mb-3">
                  ⭐ Projet phare
                </span>
              )}
              <h2 className="text-2xl font-bold mb-3">{project.title}</h2>
              <p className="text-text-secondary-light dark:text-text-secondary-dark mb-4">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs px-2 py-1 rounded bg-slate-100 dark:bg-slate-800"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 p-6 rounded-lg bg-surface-light dark:bg-surface-dark">
          <h2 className="text-2xl font-bold mb-4">Certifications</h2>
          <ul className="space-y-3">
            <li className="flex items-start gap-3">
              <span className="text-primary-light dark:text-primary-dark mt-1">✓</span>
              <div>
                <strong>Formation Administrateur d'Infrastructure Sécurisée</strong>
                <br />
                <span className="text-sm text-text-secondary-light dark:text-text-secondary-dark">
                  O'clock - En cours
                </span>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
