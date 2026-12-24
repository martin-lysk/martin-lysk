import type { Config } from '@docusaurus/preset-classic';
import type { Options as BlogOptions } from '@docusaurus/preset-classic/lib/theme/Blog';

const config: Config = {
  title: 'Martin Lysk',
  tagline: 'Notes on Git internals, SQLite, virtual filesystems and AI tooling',
  favicon: 'img/favicon.svg',
  scripts: [
    {
      src: 'https://static.cloudflareinsights.com/beacon.min.js',
      type: 'module',
      'data-cf-beacon': JSON.stringify({ token: 'de1d5417c44347c59555b5c1fd962d74' }),
    },
  ],

  url: 'https://blog.lysk.tech',
  baseUrl: '/',
  // GitHub Pages redirects /post to /post/, so canonical and sitemap URLs need the
  // slash or they point search engines at a redirect.
  trailingSlash: true,

  organizationName: 'martinlysk',
  projectName: 'martin-lysk',

  onBrokenLinks: 'throw',

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      {
        blog: {
          blogSidebarCount: 'ALL',
          blogSidebarTitle: 'All posts',
          blogTitle: 'Blog',
          blogDescription:
            'Martin Lysk writes about Git internals, running SQLite on Git, virtual filesystems, NFS and reviewing AI output in Markdown.',
          postsPerPage: 10,
          // One post per folder structure
          routeBasePath: '/',
          // Keep supporting assets and working drafts next to each post without
          // treating them as separate blog entries.
          include: ['**/readme.md'],
          editUrl: undefined,
          processBlogPosts: require('./src/utils/processBlogPostTitles.js'),
          remarkPlugins: [
            require('./src/utils/remarkGitHubAlerts.js'),
            [require('./src/utils/remarkExtractH1.js').remarkExtractH1, { removeH1: true }],
            require('./src/utils/remarkBookmarkletLinks.js'),
            require('./src/utils/remarkExcalidrawPlayer.js').remarkExcalidrawPlayer,
          ],
          rehypePlugins: [require('./src/utils/rehypeLocalVideoAssets.js')],
          feedOptions: {
            type: 'rss',
            title: 'Martin Lysk Blog RSS Feed',
            description: 'Personal blog about technology and programming',
            copyright: `Copyright © ${new Date().getFullYear()} Martin Lysk`,
            language: 'en',
          },
        } as BlogOptions,
        docs: false,
        sitemap: {
          lastmod: 'date',
          changefreq: null,
          priority: null,
          // Listing pages only repeat post excerpts.
          ignorePatterns: ['/tags/**', '/archive/**', '/authors/**'],
        },
        theme: {
          customCss: ['./src/css/custom.css'],
        },
      },
    ],
  ],

  themeConfig: {
    image: 'img/social-card.png',
    navbar: {
      title: 'Martin Lysk',
      items: [
        { to: '/', label: 'Blog', position: 'left' },
        {
          href: 'https://github.com/martin-lysk',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      copyright: `Copyright © ${new Date().getFullYear()} Martin Lysk. Built with Docusaurus.`,
    },
    prism: {
      theme: {
        plain: {
          backgroundColor: '#F3F4F6',
          color: '#1F2937',
        },
        styles: [{
          types: ['comment', 'prolog', 'doctype', 'cdata'],
          style: { color: '#6B7280' }
        }, {
          types: ['punctuation', 'operator'],
          style: { color: '#9CA3AF' }
        }, {
          types: ['property', 'tag', 'boolean', 'number', 'constant', 'symbol'],
          style: { color: '#EA580C' }
        }, {
          types: ['selector', 'attr-name', 'string', 'char', 'builtin', 'inserted'],
          style: { color: '#10B981' }
        }, {
          types: ['entity', 'url', 'attr-value', 'keyword', 'variable'],
          style: { color: '#3B82F6' }
        }, {
          types: ['atrule', 'class-name', 'function', 'deleted'],
          style: { color: '#F59E0B' }
        }, {
          types: ['regex', 'important'],
          style: { color: '#EC4899' }
        }]
      },
      darkTheme: {
        plain: {
          backgroundColor: '#1F2937',
          color: '#E5E7EB',
        },
        styles: [{
          types: ['comment', 'prolog', 'doctype', 'cdata'],
          style: { color: '#6B7280' }
        }, {
          types: ['punctuation', 'operator'],
          style: { color: '#9CA3AF' }
        }, {
          types: ['property', 'tag', 'boolean', 'number', 'constant', 'symbol'],
          style: { color: '#FB923C' }
        }, {
          types: ['selector', 'attr-name', 'string', 'char', 'builtin', 'inserted'],
          style: { color: '#34D399' }
        }, {
          types: ['entity', 'url', 'attr-value', 'keyword'],
          style: { color: '#60A5FA' }
        }, {
          types: ['atrule', 'class-name', 'function', 'deleted'],
          style: { color: '#FBBF24' }
        }, {
          types: ['regex', 'important', 'variable'],
          style: { color: '#F472B6' }
        }]
      },
      additionalLanguages: ['bash', 'typescript', 'javascript', 'python'],
    },
  } satisfies Partial<{
    [key: string]: unknown;
  }>,
  // Markdown configuration
  markdown: {
    mermaid: true,
    format: 'detect',
  },
  // Support relative images
  plugins: [],
  themes: ['@docusaurus/theme-mermaid'],
  // Client modules for client-side enhancements
  clientModules: [require.resolve('./src/client/client.js')],
};

export default config;
