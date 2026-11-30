/**
 * THIS FILE IS GENERATED; DO NOT EDIT BY HAND
 *
 * script: scripts/gen-index.ts
 * re-gen command: npm run gen
 */
import {
  SerializableDirectoryIndex,
  hydrateDirectoryIndex,
} from '@/types/directory';

const serializableDirectoryIndex: SerializableDirectoryIndex = [
  [
    '/',
    {
      path: '/',
      files: [
        {
          path: '/account-link.tsx',
          tags: [],
        },
        {
          path: '/app-shell.css',
          tags: [],
        },
        {
          path: '/apple-icon.png',
          tags: [],
        },
        {
          path: '/back-link.tsx',
          tags: [],
        },
        {
          path: '/favicon.ico',
          tags: [],
        },
        {
          path: '/fonts.css',
          tags: [],
        },
        {
          path: '/layout.tsx',
          tags: ['layout'],
        },
        {
          path: '/manifest.webmanifest',
          tags: [],
        },
        {
          path: '/nav-account-link.tsx',
          tags: [],
        },
        {
          path: '/opengraph-image.tsx',
          tags: [],
        },
        {
          path: '/root-providers.tsx',
          tags: [],
        },
        {
          path: '/site-footer.tsx',
          tags: [],
        },
        {
          path: '/top-nav.css',
          tags: [],
        },
      ],
      subDirectories: ['/articles', '/dnd', '/finance', '/fitness'],
    },
  ],
  [
    '/fitness',
    {
      path: '/fitness',
      files: [],
      subDirectories: ['/fitness/workouts'],
      description: 'Log your workouts and track your sets and reps',
    },
  ],
  [
    '/fitness/workouts',
    {
      path: '/fitness/workouts',
      files: [
        {
          path: '/fitness/workouts/page.tsx',
          tags: ['page'],
        },
      ],
      subDirectories: ['/fitness/workouts/[id]'],
      description: 'Sign in to log and view your workouts',
    },
  ],
  [
    '/fitness/workouts/[id]',
    {
      path: '/fitness/workouts/[id]',
      files: [
        {
          path: '/fitness/workouts/[id]/page.tsx',
          tags: ['page'],
        },
      ],
      subDirectories: [],
    },
  ],
  [
    '/finance',
    {
      path: '/finance',
      files: [],
      subDirectories: ['/finance/mortgages'],
      description: 'Track your mortgages and amortization schedules',
    },
  ],
  [
    '/finance/mortgages',
    {
      path: '/finance/mortgages',
      files: [
        {
          path: '/finance/mortgages/page.tsx',
          tags: ['page'],
        },
      ],
      subDirectories: ['/finance/mortgages/[id]'],
      description: 'Sign in to view and track your mortgages',
    },
  ],
  [
    '/finance/mortgages/[id]',
    {
      path: '/finance/mortgages/[id]',
      files: [
        {
          path: '/finance/mortgages/[id]/page.tsx',
          tags: ['page'],
        },
      ],
      subDirectories: [],
    },
  ],
  [
    '/dnd',
    {
      path: '/dnd',
      files: [],
      subDirectories: ['/dnd/d20', '/dnd/damage'],
      description: 'D&D tools: roll-chance and damage calculators',
    },
  ],
  [
    '/dnd/damage',
    {
      path: '/dnd/damage',
      files: [
        {
          path: '/dnd/damage/page.tsx',
          tags: ['page'],
        },
      ],
      subDirectories: [],
      description: 'Average damage for an attack roll',
    },
  ],
  [
    '/dnd/d20',
    {
      path: '/dnd/d20',
      files: [
        {
          path: '/dnd/d20/page.tsx',
          tags: ['page'],
        },
      ],
      subDirectories: [],
      description: 'Chance to meet a DC',
    },
  ],
  [
    '/articles',
    {
      path: '/articles',
      files: [
        {
          path: '/articles/JUDGE.md',
          tags: [],
        },
        {
          path: '/articles/SPEC-TEMPLATE.md',
          tags: [],
        },
        {
          path: '/articles/STYLE.md',
          tags: [],
        },
      ],
      subDirectories: [
        '/articles/personal-finance',
        '/articles/react-children',
        '/articles/redux',
        '/articles/responsive-react-components',
        '/articles/the-caribbean-comeback',
      ],
      description: 'Essays and notes — topics vary',
    },
  ],
  [
    '/articles/the-caribbean-comeback',
    {
      path: '/articles/the-caribbean-comeback',
      files: [
        {
          path: '/articles/the-caribbean-comeback/SPEC.md',
          tags: [],
        },
        {
          path: '/articles/the-caribbean-comeback/content.mdx',
          tags: ['article-content'],
        },
        {
          path: '/articles/the-caribbean-comeback/metadata.json',
          tags: ['article-meta'],
        },
        {
          path: '/articles/the-caribbean-comeback/page.gen.tsx',
          tags: ['page', 'generated'],
        },
        {
          path: '/articles/the-caribbean-comeback/opengraph-image.gen.tsx',
          tags: ['generated'],
        },
      ],
      subDirectories: [],
      description:
        "The Caribbean is taking Boston's beach traffic from Florida — 11% of it in 2018, 18.6% by 2025. The comeback is a story about charter planes, travel agencies, and the scheduled airlines that replaced them.",
      date: '2026-11-28',
    },
  ],
  [
    '/articles/responsive-react-components',
    {
      path: '/articles/responsive-react-components',
      files: [
        {
          path: '/articles/responsive-react-components/content.mdx',
          tags: ['article-content'],
        },
        {
          path: '/articles/responsive-react-components/metadata.json',
          tags: ['article-meta'],
        },
        {
          path: '/articles/responsive-react-components/page.gen.tsx',
          tags: ['page', 'generated'],
        },
        {
          path: '/articles/responsive-react-components/opengraph-image.gen.tsx',
          tags: ['generated'],
        },
      ],
      subDirectories: [],
      description: 'A pattern for creating responsive components',
      date: '2019-11-10',
    },
  ],
  [
    '/articles/redux',
    {
      path: '/articles/redux',
      files: [],
      subDirectories: [
        '/articles/redux/react-redux',
        '/articles/redux/redux-minus-react',
      ],
      description: 'Articles about Redux',
    },
  ],
  [
    '/articles/redux/redux-minus-react',
    {
      path: '/articles/redux/redux-minus-react',
      files: [
        {
          path: '/articles/redux/redux-minus-react/content.mdx',
          tags: ['article-content'],
        },
        {
          path: '/articles/redux/redux-minus-react/metadata.json',
          tags: ['article-meta'],
        },
        {
          path: '/articles/redux/redux-minus-react/page.gen.tsx',
          tags: ['page', 'generated'],
        },
        {
          path: '/articles/redux/redux-minus-react/opengraph-image.gen.tsx',
          tags: ['generated'],
        },
      ],
      subDirectories: ['/articles/redux/redux-minus-react/images'],
      description: 'A truly barebones intro to Redux',
      date: '2020-09-28',
    },
  ],
  [
    '/articles/redux/redux-minus-react/images',
    {
      path: '/articles/redux/redux-minus-react/images',
      files: [],
      subDirectories: [
        '/articles/redux/redux-minus-react/images/reducer-example-1',
        '/articles/redux/redux-minus-react/images/reducer-example-2',
        '/articles/redux/redux-minus-react/images/reducer-generic',
        '/articles/redux/redux-minus-react/images/state-to-ui',
      ],
    },
  ],
  [
    '/articles/redux/redux-minus-react/images/state-to-ui',
    {
      path: '/articles/redux/redux-minus-react/images/state-to-ui',
      files: [
        {
          path: '/articles/redux/redux-minus-react/images/state-to-ui/dark.png',
          tags: [],
        },
        {
          path: '/articles/redux/redux-minus-react/images/state-to-ui/light.png',
          tags: [],
        },
        {
          path: '/articles/redux/redux-minus-react/images/state-to-ui/src.excalidraw',
          tags: [],
        },
      ],
      subDirectories: [],
    },
  ],
  [
    '/articles/redux/redux-minus-react/images/reducer-generic',
    {
      path: '/articles/redux/redux-minus-react/images/reducer-generic',
      files: [
        {
          path: '/articles/redux/redux-minus-react/images/reducer-generic/dark.png',
          tags: [],
        },
        {
          path: '/articles/redux/redux-minus-react/images/reducer-generic/light.png',
          tags: [],
        },
        {
          path: '/articles/redux/redux-minus-react/images/reducer-generic/src.excalidraw',
          tags: [],
        },
      ],
      subDirectories: [],
    },
  ],
  [
    '/articles/redux/redux-minus-react/images/reducer-example-2',
    {
      path: '/articles/redux/redux-minus-react/images/reducer-example-2',
      files: [
        {
          path: '/articles/redux/redux-minus-react/images/reducer-example-2/dark.png',
          tags: [],
        },
        {
          path: '/articles/redux/redux-minus-react/images/reducer-example-2/light.png',
          tags: [],
        },
        {
          path: '/articles/redux/redux-minus-react/images/reducer-example-2/src.excalidraw',
          tags: [],
        },
      ],
      subDirectories: [],
    },
  ],
  [
    '/articles/redux/redux-minus-react/images/reducer-example-1',
    {
      path: '/articles/redux/redux-minus-react/images/reducer-example-1',
      files: [
        {
          path: '/articles/redux/redux-minus-react/images/reducer-example-1/dark.png',
          tags: [],
        },
        {
          path: '/articles/redux/redux-minus-react/images/reducer-example-1/light.png',
          tags: [],
        },
        {
          path: '/articles/redux/redux-minus-react/images/reducer-example-1/src.excalidraw',
          tags: [],
        },
      ],
      subDirectories: [],
    },
  ],
  [
    '/articles/redux/react-redux',
    {
      path: '/articles/redux/react-redux',
      files: [
        {
          path: '/articles/redux/react-redux/content.mdx',
          tags: ['article-content'],
        },
        {
          path: '/articles/redux/react-redux/metadata.json',
          tags: ['article-meta'],
        },
        {
          path: '/articles/redux/react-redux/page.gen.tsx',
          tags: ['page', 'generated'],
        },
        {
          path: '/articles/redux/react-redux/opengraph-image.gen.tsx',
          tags: ['generated'],
        },
      ],
      subDirectories: [],
      description:
        'Explores how React Redux helps to integrate Redux with React apps',
      date: '2020-09-30',
    },
  ],
  [
    '/articles/react-children',
    {
      path: '/articles/react-children',
      files: [
        {
          path: '/articles/react-children/content.mdx',
          tags: ['article-content'],
        },
        {
          path: '/articles/react-children/metadata.json',
          tags: ['article-meta'],
        },
        {
          path: '/articles/react-children/page.gen.tsx',
          tags: ['page', 'generated'],
        },
        {
          path: '/articles/react-children/opengraph-image.gen.tsx',
          tags: ['generated'],
        },
      ],
      subDirectories: ['/articles/react-children/images'],
      description: 'Benefits of using the "children" prop in React',
      date: '2021-05-22',
    },
  ],
  [
    '/articles/react-children/images',
    {
      path: '/articles/react-children/images',
      files: [
        {
          path: '/articles/react-children/images/think-of-the-children.jpg',
          tags: [],
        },
      ],
      subDirectories: [],
    },
  ],
  [
    '/articles/personal-finance',
    {
      path: '/articles/personal-finance',
      files: [
        {
          path: '/articles/personal-finance/content.mdx',
          tags: ['article-content'],
        },
        {
          path: '/articles/personal-finance/metadata.json',
          tags: ['article-meta'],
        },
        {
          path: '/articles/personal-finance/page.gen.tsx',
          tags: ['page', 'generated'],
        },
        {
          path: '/articles/personal-finance/opengraph-image.gen.tsx',
          tags: ['generated'],
        },
      ],
      subDirectories: ['/articles/personal-finance/images'],
      description:
        "A personal finance guide for folks who don't have time for personal finance",
      date: '2024-02-13',
    },
  ],
  [
    '/articles/personal-finance/images',
    {
      path: '/articles/personal-finance/images',
      files: [
        {
          path: '/articles/personal-finance/images/bank-teller.jpeg',
          tags: [],
        },
        {
          path: '/articles/personal-finance/images/buried-candy.jpeg',
          tags: [],
        },
        {
          path: '/articles/personal-finance/images/knight-money.jpeg',
          tags: [],
        },
        {
          path: '/articles/personal-finance/images/money-choices.jpeg',
          tags: [],
        },
        {
          path: '/articles/personal-finance/images/stock-market.jpeg',
          tags: [],
        },
      ],
      subDirectories: [],
    },
  ],
];
export const directoryIndex = hydrateDirectoryIndex(serializableDirectoryIndex);
