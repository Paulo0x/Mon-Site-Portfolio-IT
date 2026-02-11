export type Category = 'support-it' | 'admin-systeme' | 'reseaux' | 'cybersecurite';

export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  category: Category;
  tags: string[];
  description: string;
  content: string;
  featured?: boolean;
  readingTime: string;
}

export interface BlogPostMetadata extends Omit<BlogPost, 'content'> {
  excerpt: string;
}

export interface CategoryInfo {
  id: Category;
  name: string;
  description: string;
  icon: string;
}

export const CATEGORIES: Record<Category, CategoryInfo> = {
  'support-it': {
    id: 'support-it',
    name: 'Support IT / Helpdesk',
    description: 'Dépannage, assistance utilisateurs, outils de ticketing',
    icon: '🛠️'
  },
  'admin-systeme': {
    id: 'admin-systeme',
    name: 'Administration Système',
    description: 'Linux, Windows Server, PowerShell, Active Directory',
    icon: '⚙️'
  },
  'reseaux': {
    id: 'reseaux',
    name: 'Réseaux',
    description: 'TCP/IP, routage, switching, VPN, firewall',
    icon: '🌐'
  },
  'cybersecurite': {
    id: 'cybersecurite',
    name: 'Cybersécurité',
    description: 'Hardening, pentest, SIEM, incident response',
    icon: '🔒'
  }
};
