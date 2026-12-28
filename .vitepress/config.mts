import { defineConfig } from 'vitepress'
import type MarkdownIt from 'markdown-it'

/**
 * Les fichiers Markdown du dépôt pointent vers Readme.md / README.md
 * pour rester lisibles tels quels sur GitHub. VitePress les sert comme
 * pages d'index : on réécrit donc uniquement les href générés.
 */
function rewriteGithubReadmeLinks(md: MarkdownIt) {
  const defaultRender =
    md.renderer.rules.link_open ??
    ((tokens, idx, options, _env, self) => self.renderToken(tokens, idx, options))

  md.renderer.rules.link_open = (tokens, idx, options, env, self) => {
    const token = tokens[idx]
    const hrefIndex = token.attrIndex('href')

    if (hrefIndex >= 0) {
      const href = token.attrs![hrefIndex][1]
      token.attrs![hrefIndex][1] = rewriteReadmeHref(href)
    }

    return defaultRender(tokens, idx, options, env, self)
  }
}

function rewriteReadmeHref(href: string): string {
  if (!href || /^(?:[a-z][a-z0-9+.-]*:|\/\/|#)/i.test(href)) {
    return href
  }

  const hashIndex = href.indexOf('#')
  const path = hashIndex === -1 ? href : href.slice(0, hashIndex)
  const hash = hashIndex === -1 ? '' : href.slice(hashIndex)

  if (!/(?:^|\/)readme\.md$/i.test(path)) {
    return href
  }

  const rewritten = path.replace(/(?:^|\/)readme\.md$/i, (match) =>
    match.startsWith('/') ? '/' : './',
  )

  return `${rewritten}${hash}`
}

export default defineConfig({
  lang: 'fr-FR',
  title: 'Documents — Calvin Enos',
  description:
    'Base de connaissances technique, guides pratiques et catalogue d’outils.',
  base: '/documents/',
  appearance: true,
  cleanUrls: true,
  head: [['link', { rel: 'icon', href: '/documents/favicon.svg' }]],

  // Readme.md racine → page d'accueil ; README.md de domaine → /domaine/
  rewrites: {
    'Readme.md': 'index.md',
    ':dir/README.md': ':dir/index.md',
  },

  markdown: {
    config: rewriteGithubReadmeLinks,
  },

  themeConfig: {
    search: {
      provider: 'local',
      options: {
        locales: {
          root: {
            translations: {
              button: {
                buttonText: 'Rechercher',
                buttonAriaLabel: 'Rechercher',
              },
              modal: {
                displayDetails: 'Afficher la liste détaillée',
                resetButtonTitle: 'Effacer la recherche',
                backButtonTitle: 'Fermer la recherche',
                noResultsText: 'Aucun résultat pour',
                footer: {
                  selectText: 'ouvrir',
                  navigateText: 'naviguer',
                  closeText: 'fermer',
                },
              },
            },
          },
        },
      },
    },

    nav: [
      { text: 'Accueil', link: '/' },
      { text: 'Catalogue d’outils', link: '/outils/' },
      { text: 'Linux & Serveurs', link: '/linux/' },
      { text: 'Dev & IA', link: '/developpement/' },
      { text: 'Contribuer', link: '/CONTRIBUTING' },
    ],

    sidebar: [
      {
        text: 'Accueil',
        items: [
          { text: 'Documentation IT', link: '/' },
          { text: 'Contribuer', link: '/CONTRIBUTING' },
        ],
      },
      {
        text: 'Systèmes & Réseaux',
        collapsed: false,
        items: [
          {
            text: 'Linux',
            collapsed: true,
            items: [
              { text: 'Vue d’ensemble', link: '/linux/' },
              { text: 'Commandes essentielles', link: '/linux/commandes-essentielles' },
              { text: 'Permissions et utilisateurs', link: '/linux/permissions-utilisateurs' },
              { text: 'Scripts Bash', link: '/linux/bash-scripting' },
              { text: 'Services systemd', link: '/linux/systemd-services' },
              {
                text: 'Sécurisation post-installation',
                link: '/linux/securisation-post-installation',
              },
            ],
          },
          {
            text: 'Serveurs',
            collapsed: true,
            items: [
              { text: 'Vue d’ensemble', link: '/serveurs/' },
              { text: 'Sécurisation SSH', link: '/serveurs/securisation-ssh-serveur' },
              { text: 'Nginx reverse proxy', link: '/serveurs/nginx-reverse-proxy' },
              { text: 'Supervision et logs', link: '/serveurs/supervision-logs' },
              { text: 'Sauvegardes et maintenance', link: '/serveurs/sauvegardes-maintenance' },
            ],
          },
          {
            text: 'Réseaux',
            collapsed: true,
            items: [
              { text: 'Vue d’ensemble', link: '/reseaux/' },
              { text: 'Fondamentaux TCP/IP', link: '/reseaux/fondamentaux-tcp-ip' },
              { text: 'DNS, HTTP et HTTPS', link: '/reseaux/dns-http-https' },
              { text: 'Diagnostic réseau', link: '/reseaux/diagnostic-reseau' },
              { text: 'Pare-feu et VPN', link: '/reseaux/pare-feu-vpn' },
            ],
          },
          {
            text: 'Cybersécurité',
            collapsed: true,
            items: [
              { text: 'Vue d’ensemble', link: '/cybersecurite/' },
              {
                text: 'Bonnes pratiques de sécurité',
                link: '/cybersecurite/bonnes-pratiques-securite',
              },
              { text: 'OWASP Top 10', link: '/cybersecurite/owasp-top-10' },
              { text: 'Chiffrement, TLS et SSH', link: '/cybersecurite/chiffrement-tls-ssh' },
              { text: 'Outils d’audit de sécurité', link: '/cybersecurite/outils-audit-securite' },
            ],
          },
        ],
      },
      {
        text: 'Développement & Plateformes',
        collapsed: false,
        items: [
          {
            text: 'Développement',
            collapsed: true,
            items: [
              { text: 'Vue d’ensemble', link: '/developpement/' },
              { text: 'Bonnes pratiques de code', link: '/developpement/bonnes-pratiques-code' },
              { text: 'API REST et HTTP', link: '/developpement/apis-rest-http' },
              { text: 'Python essentiels', link: '/developpement/python-essentiels' },
              { text: 'JavaScript et TypeScript', link: '/developpement/javascript-typescript' },
            ],
          },
          {
            text: 'Git',
            collapsed: true,
            items: [
              { text: 'Vue d’ensemble', link: '/git/' },
              { text: 'Commandes essentielles', link: '/git/commandes-essentielles' },
              { text: 'Clone partiel (sparse-checkout)', link: '/git/sparse-checkout' },
              { text: 'Branches et workflows', link: '/git/branches-workflows' },
              { text: 'Résolution de conflits', link: '/git/resolution-conflits' },
              { text: 'Bonnes pratiques GitHub', link: '/git/bonnes-pratiques-github' },
            ],
          },
          {
            text: 'DevOps',
            collapsed: true,
            items: [
              { text: 'Vue d’ensemble', link: '/devops/' },
              { text: 'Docker essentiels', link: '/devops/docker-essentiels' },
              { text: 'Docker Compose', link: '/devops/docker-compose-guide' },
              { text: 'CI/CD avec GitHub Actions', link: '/devops/cicd-github-actions' },
              { text: 'Kubernetes et IaC', link: '/devops/kubernetes-iac-bases' },
            ],
          },
          {
            text: 'Cloud',
            collapsed: true,
            items: [
              { text: 'Vue d’ensemble', link: '/cloud/' },
              { text: 'Fondamentaux du cloud', link: '/cloud/fondamentaux-cloud' },
              { text: 'Comparatif AWS, Azure et GCP', link: '/cloud/comparatif-aws-azure-gcp' },
              { text: 'IAM et sécurité cloud', link: '/cloud/iam-securite-cloud' },
              { text: 'Déploiement : bonnes pratiques', link: '/cloud/deploiement-bonnes-pratiques' },
            ],
          },
        ],
      },
      {
        text: 'Data & Intelligence Artificielle',
        collapsed: false,
        items: [
          {
            text: 'Intelligence Artificielle',
            collapsed: true,
            items: [
              { text: 'Vue d’ensemble', link: '/intelligence-artificielle/' },
              {
                text: 'Fondamentaux IA et ML',
                link: '/intelligence-artificielle/fondamentaux-ia-ml',
              },
              {
                text: 'LLM et prompt engineering',
                link: '/intelligence-artificielle/llm-prompt-engineering',
              },
              { text: 'RAG et agents', link: '/intelligence-artificielle/rag-et-agents' },
              {
                text: 'Outils et écosystème IA',
                link: '/intelligence-artificielle/outils-ecosysteme-ia',
              },
            ],
          },
          {
            text: 'Data',
            collapsed: true,
            items: [
              { text: 'Vue d’ensemble', link: '/data/' },
              { text: 'Formats de données', link: '/data/formats-donnees' },
              { text: 'Pipelines ETL / ELT', link: '/data/pipelines-etl-elt' },
              { text: 'Analyse Python et SQL', link: '/data/analyse-python-sql' },
              { text: 'Qualité et gouvernance', link: '/data/qualite-gouvernance-data' },
            ],
          },
          {
            text: 'Bases de données',
            collapsed: true,
            items: [
              { text: 'Vue d’ensemble', link: '/bases-de-donnees/' },
              { text: 'SQL essentiels', link: '/bases-de-donnees/sql-essentiels' },
              { text: 'Guide PostgreSQL', link: '/bases-de-donnees/postgresql-guide' },
              { text: 'NoSQL : Redis et MongoDB', link: '/bases-de-donnees/nosql-redis-mongodb' },
              { text: 'Indexation et sauvegardes', link: '/bases-de-donnees/indexation-sauvegardes' },
            ],
          },
        ],
      },
      {
        text: 'Catalogue & Pratique',
        collapsed: false,
        items: [
          {
            text: 'Outils',
            collapsed: false,
            items: [
              { text: 'Index du catalogue', link: '/outils/' },
              {
                text: 'Applications web et extensions',
                link: '/outils/applications-web-et-extensions',
              },
              { text: 'Applications desktop', link: '/outils/applications-desktop' },
              {
                text: 'Auto-hébergement et homelab',
                link: '/outils/auto-hebergement-et-homelab',
              },
              {
                text: 'Réseaux, proxy et serveurs',
                link: '/outils/reseaux-proxy-et-serveurs',
              },
              { text: 'Sécurité et pentest', link: '/outils/securite-et-pentest' },
              { text: 'Logiciels licence Apache', link: '/outils/logiciels-licence-apache' },
            ],
          },
          {
            text: 'Tutoriels',
            collapsed: true,
            items: [
              { text: 'Vue d’ensemble', link: '/tutoriels/' },
              { text: 'Configurer SSH pour GitHub', link: '/tutoriels/configurer-ssh-github' },
              {
                text: 'Déployer une app Docker, Nginx et HTTPS',
                link: '/tutoriels/deployer-app-docker-nginx-https',
              },
              {
                text: 'Automatiser avec cron et systemd',
                link: '/tutoriels/automatiser-cron-systemd',
              },
              { text: 'Dépannage courant Linux', link: '/tutoriels/depannage-courant-linux' },
            ],
          },
        ],
      },
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/Calvin-Enos/documents' },
    ],

    outline: { label: 'Sur cette page' },
    docFooter: { prev: 'Précédent', next: 'Suivant' },
    darkModeSwitchLabel: 'Thème',
    lightModeSwitchTitle: 'Passer au thème clair',
    darkModeSwitchTitle: 'Passer au thème sombre',
    sidebarMenuLabel: 'Menu',
    returnToTopLabel: 'Haut de page',
    langMenuLabel: 'Changer de langue',
    skipToContentLabel: 'Aller au contenu',
    notFound: {
      title: 'PAGE INTROUVABLE',
      quote:
        'Cette adresse ne correspond à aucune page de la documentation.',
      linkLabel: 'Retour à l’accueil',
      linkText: 'Retour à l’accueil',
    },
  },
})
