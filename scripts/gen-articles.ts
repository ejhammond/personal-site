#!/usr/bin/env ts-node

import fs from 'fs/promises';
import path from 'path';
import {
  ArticleSeries,
  MDXArticleMetadata,
} from '@/types/mdx-article-metadata';
import { makeHeading } from '../src/utils/string';
import {
  APP_ROOT,
  ARTICLES_ROOT,
  ARTICLE_CONTENT_FILENAME,
  REPO_ROOT,
  toFilePath,
  traverseDirectory,
} from './traverse';
import { DirectoryIndex, FileTag } from '@/types/directory';

function getArticleDisplayName(contentOrMetadataFile: string): string {
  const p = path.parse(contentOrMetadataFile);
  return p.dir.replace(ARTICLES_ROOT, '');
}

async function getMetadata(metadataFile: string): Promise<MDXArticleMetadata> {
  const pagePath = path.parse(metadataFile);
  const pageRoot = pagePath.dir;

  const metadataFileContent = await fs.readFile(metadataFile, {
    encoding: 'utf-8',
  });

  const data = JSON.parse(metadataFileContent);

  const assertExists = (key: string) => {
    if (typeof data[key] !== 'string') {
      throw new Error(
        `Frontmatter error: ${getArticleDisplayName(
          metadataFile,
        )} is missing metadata: "${key}"`,
      );
    }
    return data[key];
  };

  const title = assertExists('title');
  const description = assertExists('description');
  const date = assertExists('date');

  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    throw new Error(
      `Frontmatter error: ${getArticleDisplayName(
        metadataFile,
      )} date must be in format YYYY-MM-DD`,
    );
  }

  // assume that I wrote the article if we don't have an explicit author
  const author = typeof data.author === 'string' ? data.author : 'EJ Hammond';
  const tags = Array.isArray(data.tags) ? data.tags : [];

  return {
    // the key is just the name of the parent folder
    articleKey: pageRoot
      .replace(path.resolve(pageRoot, '..'), '')
      .replace(/^\//, ''),
    title,
    description,
    author,
    date,
    tags,
    repoPath: path
      .join(metadataFile, '..', ARTICLE_CONTENT_FILENAME)
      .replace(REPO_ROOT, ''),
    uriPath: pageRoot.replace(APP_ROOT, ''),
  };
}

/**
 * Groups the index's article directories by parent folder. A parent
 * folder directly under /articles with two or more articles is a
 * series; every part maps to the same ArticleSeries (parts ordered by
 * date, first part first).
 */
function buildSeriesMap(
  directoryIndex: DirectoryIndex,
): Map<string, ArticleSeries> {
  const byParent = new Map<
    string,
    Array<{ uriPath: string; title: string; date: string }>
  >();
  for (const dir of directoryIndex.values()) {
    if (dir.article == null || dir.date == null) {
      continue;
    }
    const parent = dir.path.split('/').slice(0, -1).join('/') || '/';
    const parts = byParent.get(parent) ?? [];
    parts.push({ uriPath: dir.path, title: dir.article.title, date: dir.date });
    byParent.set(parent, parts);
  }

  const seriesMap = new Map<string, ArticleSeries>();
  for (const [parent, parts] of byParent) {
    if (parent === '/articles' || !parent.startsWith('/articles/')) {
      continue;
    }
    if (parts.length < 2) {
      continue;
    }
    const sorted = parts.toSorted((a, b) => a.date.localeCompare(b.date));
    const series: ArticleSeries = {
      title: makeHeading(parent.split('/').at(-1) ?? parent),
      parts: sorted,
    };
    for (const part of sorted) {
      seriesMap.set(part.uriPath, series);
    }
  }
  return seriesMap;
}

async function genPage(
  contentFile: string,
  metadataFile: string,
  series?: ArticleSeries,
): Promise<void> {
  const baseMetadata = await getMetadata(metadataFile);
  const metadata: MDXArticleMetadata =
    series == null ? baseMetadata : { ...baseMetadata, series };

  const p = path.parse(contentFile);
  const dir = p.dir;

  const fileContents = `
/**
 * THIS FILE IS GENERATED; DO NOT EDIT BY HAND
 *
 * script: scripts/gen-articles.ts
 * re-gen command: npm run gen
 */

import { MDXTemplate } from '@/templates/mdx-template';
import type { Metadata } from 'next';
import Content from './${p.name}${p.ext}';

const meta = ${JSON.stringify(metadata, null, 2)};

export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  openGraph: {
    title: meta.title,
    description: meta.description,
    type: 'article',
    publishedTime: meta.date,
    authors: [meta.author],
    url: meta.uriPath,
  },
  twitter: {
    card: 'summary_large_image',
    title: meta.title,
    description: meta.description,
  },
};

export default function Page() {
  return (
    <MDXTemplate {...meta}>
      <Content />
    </MDXTemplate>
  );
}
  `.trim();

  await fs.writeFile(path.resolve(dir, 'page.gen.tsx'), fileContents, {
    encoding: 'utf-8',
  });

  const ogImageContents = `
/**
 * THIS FILE IS GENERATED; DO NOT EDIT BY HAND
 *
 * script: scripts/gen-articles.ts
 * re-gen command: npm run gen
 */

import { articleOgImage } from '@/utils/og-image';

const meta = ${JSON.stringify(metadata, null, 2)};

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const alt = ${JSON.stringify(metadata.title)};

export default function Image() {
  return articleOgImage({
    title: meta.title,
    date: meta.date,
    author: meta.author,
  });
}
  `.trim();

  // NOTE: the standard filename (not opengraph-image.gen.tsx) is required —
  // Vercel's deployment packaging does not route the .gen variant even
  // though `next start` serves it. It is gitignored and cleaned by
  // gen-clean like the other generated article files.
  await fs.writeFile(path.resolve(dir, 'opengraph-image.tsx'), ogImageContents, {
    encoding: 'utf-8',
  });
}

export async function genArticles(
  directoryIndex: DirectoryIndex,
): Promise<DirectoryIndex> {
  // The index is read once and shared with genIndexes (see gen.ts), so
  // return an updated copy recording each page written — otherwise
  // genIndexes would see no page file here and overwrite the article
  // page with a directory page.
  const updatedIndex = new Map(directoryIndex);
  const seriesMap = buildSeriesMap(directoryIndex);

  await traverseDirectory(directoryIndex, async (dir) => {
    const contentFile = dir.files.find((file) =>
      file.tags.has('article-content'),
    );

    if (contentFile == null) {
      return;
    }

    const metadataFile = dir.files.find((file) =>
      file.tags.has('article-meta'),
    );

    if (metadataFile == null) {
      throw new Error(
        'Articles must have a metadata.json file in the directory.',
      );
    }

    await genPage(
      toFilePath(contentFile.path),
      toFilePath(metadataFile.path),
      seriesMap.get(dir.path),
    );

    updatedIndex.set(dir.path, {
      ...dir,
      files: [
        ...dir.files,
        {
          path: `${dir.path}/page.gen.tsx`,
          tags: new Set<FileTag>(['page', 'generated']),
        },
        {
          path: `${dir.path}/opengraph-image.tsx`,
          tags: new Set<FileTag>([]),
        },
      ],
    });
  });

  return updatedIndex;
}
