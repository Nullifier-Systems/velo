import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'Velo',
  tagline: 'Anonymous cash liquidity on Stellar',
  favicon: 'img/favicon.ico',

  url: 'https://velo.network',
  baseUrl: '/',

  organizationName: 'Nullifier-Systems',
  projectName: 'velo',

  onBrokenLinks: 'warn',
  onBrokenMarkdownLinks: 'warn',

  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'es'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          editUrl: 'https://github.com/Nullifier-Systems/velo/tree/main/website/',
          routeBasePath: '/',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    image: 'img/velo-social-card.jpg',
    navbar: {
      title: 'Velo',
      logo: {
        alt: 'Velo Logo',
        src: 'img/logo.svg',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'tutorialSidebar',
          position: 'left',
          label: 'Documentation',
        },
        {
          href: 'https://github.com/Nullifier-Systems/velo',
          label: 'GitHub',
          position: 'right',
        },
        {
          type: 'localeDropdown',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Docs',
          items: [
            {
              label: 'Introduction',
              to: '/introduction',
            },
            {
              label: 'How It Works',
              to: '/how-it-works',
            },
            {
              label: 'Quick Start',
              to: '/category/for-users',
            },
          ],
        },
        {
          title: 'Community',
          items: [
            {
              label: 'GitHub Discussions',
              href: 'https://github.com/Nullifier-Systems/velo/discussions',
            },
            {
              label: 'Report Issue',
              href: 'https://github.com/Nullifier-Systems/velo/issues',
            },
          ],
        },
        {
          title: 'More',
          items: [
            {
              label: 'GitHub',
              href: 'https://github.com/Nullifier-Systems/velo',
            },
            {
              label: 'Stellar',
              href: 'https://stellar.org',
            },
            {
              label: 'Drips Wave',
              href: 'https://www.drips.network/wave/stellar',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Nullifier Systems. Built with Docusaurus.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['rust', 'bash', 'json'],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
