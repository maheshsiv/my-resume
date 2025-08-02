// @ts-check
// `@type` JSDoc annotations allow editor autocompletion and type checking
// (when paired with `@ts-check`).
// There are various equivalent ways to declare your Docusaurus config.
// See: https://docusaurus.io/docs/api/docusaurus-config

import {themes as prismThemes} from 'prism-react-renderer';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Mahesh - Software Developer',
  tagline: 'Full Stack Developer', // Update with your role
  favicon: 'img/favicon.ico',

  url: 'https://maheshsiv.github.io',
  baseUrl: '/my-resume/',

  organizationName: 'maheshsiv',
  projectName: 'my-resume',
  trailingSlash: false,

  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: './sidebars.js',
          routeBasePath: '/', // This makes docs the landing page
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      navbar: {
        title: 'Mahesh',
        items: [
          {
            to: '/',
            label: 'About Me',
            position: 'left',
          },
          {
            to: '/projects',
            label: 'Projects',
            position: 'left',
          },
          {
            href: 'https://github.com/maheshsiv',
            label: 'GitHub',
            position: 'right',
          }
        ],
      },
    }),
};

export default config;
