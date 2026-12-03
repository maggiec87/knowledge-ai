
const remarkMath = require('remark-math');
const rehypeKatex = require('rehype-katex');

import {Config} from '@docusaurus/types';

const config: Config = {
  title: 'Knowledge & AI',
  tagline: 'A Learning & Engineering Hub for AI Knowledge Systems',
  favicon: 'img/logo.svg',

  url: 'https://maggiec87.github.io',
  baseUrl: '/knowledge-ai/',
  organizationName: 'maggiec87',
  projectName: 'knowledge-ai',

  onBrokenLinks: 'throw',

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  markdown: {
      mermaid: true,
    },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          remarkPlugins: [remarkMath],
          rehypePlugins: [rehypeKatex],
        },
        blog: {
          showReadingTime: true,
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      },
    ],
  ],

  themes: ['@docusaurus/theme-mermaid'],

  themeConfig: {
    image: 'img/logo.svg',

    navbar: {
      title: 'Knowledge & AI',
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'knowledgeArchitectureSidebar',
          label: 'Knowledge Arch.',
          position: 'left',
        },
        {
          type: 'docSidebar',
          sidebarId: 'knowledgeEngineeringSidebar',
          label: 'Knowledge Eng.',
          position: 'left',
        },
        {
          type: 'docSidebar',
          sidebarId: 'aiApplicationEngineeringSidebar',
          label: 'AI Application',
          position: 'left',
        },
        {
          type: 'docSidebar',
          sidebarId: 'evaluationOptimizationSidebar',
          label: 'Evaluation & Optimization',
          position: 'left',
        },
        {
          to: '/career-roadmaps',
          label: 'Career Roadmaps',
          position: 'right',
        },
        {
          href: 'https://github.com/maggiec87/knowledge-ai',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },

    footer: {
      style: 'dark',
      links: [
        {
          title: 'Learn',
          items: [
            {
              label: 'KnowledgeArch.',
              to: '/docs/knowledge-arch/overview',
            },
            {
              label: 'KnowledgeEng.',
              to: '/docs/knowledge-eng/overview',
            },
          ],
        },
        {
          title: 'Build',
          items: [
            {
              label: 'AI Application',
              to: '/docs/ai-application/overview',
            },
            {
              label: 'Evaluation & Optimization',
              to: '/docs/evaluation-optimization/overview',
            },
          ],
        },
        {
          title: 'Explore',
          items: [
            {
              label: 'Career Roadmaps',
              to: '/career-roadmaps',
            },
            {
              label: 'Projects',
              to: '/projects',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Knowledge & AI. Built with Docusaurus.`,
    },

    prism: {
      theme: require('prism-react-renderer').themes.github,
      darkTheme: require('prism-react-renderer').themes.dracula,
      additionalLanguages: [
        'bash',
        'python',
        'json',
        'yaml',
        'sql',
        'typescript',
      ],
    },
  },
};

export default config;
