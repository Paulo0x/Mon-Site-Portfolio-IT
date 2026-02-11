import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'À propos',
  description: 'En savoir plus sur mon parcours et mes compétences en infrastructure IT',
};

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">À propos de moi</h1>

        <div className="prose prose-slate dark:prose-invert max-w-none">
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4">Qui suis-je ?</h2>
            <p className="text-lg text-text-secondary-light dark:text-text-secondary-dark">
              Je suis Paulo, étudiant passionné par l'informatique et actuellement en formation{' '}
              <strong>Administrateur d'Infrastructure Sécurisée</strong> chez O'clock.
            </p>
            <p className="text-lg text-text-secondary-light dark:text-text-secondary-dark">
              Ce site web me permet de partager mes connaissances acquises durant ma formation et
              mes projets personnels dans les domaines du support IT, de l'administration système,
              des réseaux et de la cybersécurité.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4">Formation</h2>
            <div className="p-6 rounded-lg bg-surface-light dark:bg-surface-dark">
              <h3 className="text-xl font-bold mb-2">
                🎓 Administrateur d'Infrastructure Sécurisée
              </h3>
              <p className="text-primary-light dark:text-primary-dark font-medium mb-2">
                O'clock - 2026
              </p>
              <p className="text-text-secondary-light dark:text-text-secondary-dark">
                Formation intensive couvrant l'administration système et réseau, la virtualisation,
                la sécurité des infrastructures, et les bonnes pratiques DevOps.
              </p>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4">Compétences Techniques</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-lg font-bold mb-3">Administration Système</h3>
                <ul className="space-y-2 text-text-secondary-light dark:text-text-secondary-dark">
                  <li>• Windows Server</li>
                  <li>• Active Directory</li>
                  <li>• PowerShell</li>
                  <li>• Linux (Debian, Ubuntu)</li>
                  <li>• Bash scripting</li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-bold mb-3">Réseaux & Sécurité</h3>
                <ul className="space-y-2 text-text-secondary-light dark:text-text-secondary-dark">
                  <li>• TCP/IP</li>
                  <li>• Firewall (pfSense)</li>
                  <li>• VPN</li>
                  <li>• DNS, DHCP</li>
                  <li>• Hardening</li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-bold mb-3">Virtualisation</h3>
                <ul className="space-y-2 text-text-secondary-light dark:text-text-secondary-dark">
                  <li>• Hyper-V</li>
                  <li>• VirtualBox</li>
                  <li>• VMware</li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-bold mb-3">Outils</h3>
                <ul className="space-y-2 text-text-secondary-light dark:text-text-secondary-dark">
                  <li>• Git / GitHub</li>
                  <li>• VS Code</li>
                  <li>• Wireshark</li>
                  <li>• Nmap</li>
                </ul>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">Contact</h2>
            <p className="text-text-secondary-light dark:text-text-secondary-dark mb-4">
              N'hésitez pas à me contacter si vous avez des questions sur mes tutoriels ou si vous
              souhaitez échanger sur l'infrastructure IT et la cybersécurité.
            </p>
            <div className="flex gap-4">
              <a
                href="https://github.com/yourusername"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 bg-slate-800 dark:bg-slate-700 text-white rounded-lg hover:opacity-90 transition-opacity"
              >
                GitHub
              </a>
              <a
                href="https://linkedin.com/in/yourprofile"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:opacity-90 transition-opacity"
              >
                LinkedIn
              </a>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
