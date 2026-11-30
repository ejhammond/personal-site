import { SiteFooter } from '@/app/site-footer';
import { ArticleList, ArticleListItemData } from '@/components/article-list';
import { directoryIndex } from '@/templates/directory-index.gen';
import { makeHeading } from '@/utils/string';
import { Layout, LayoutContent, LayoutFooter } from '@astryxdesign/core/Layout';
import { VStack } from '@astryxdesign/core/Stack';
import { Heading, Text } from '@astryxdesign/core/Text';

export const metadata = {
  title: 'Articles',
  description: 'Essays and notes — topics vary.',
};

/**
 * The articles index: one row per article, newest first. A series
 * folder collapses to a single entry — positioned by its latest part,
 * linking to its first part; the parts are navigable from inside the
 * articles themselves.
 */
function articleIndexItems(): Array<ArticleListItemData> {
  const articlesDir = directoryIndex.get('/articles');
  if (articlesDir == null) {
    return [];
  }

  const items: Array<ArticleListItemData> = [];
  for (const subPath of articlesDir.subDirectories) {
    const sub = directoryIndex.get(subPath);
    if (sub == null) {
      continue;
    }

    if (sub.article != null && sub.date != null) {
      items.push({
        href: sub.path,
        title: sub.article.title,
        date: sub.date,
        description: sub.description,
      });
      continue;
    }

    const parts = sub.subDirectories
      .map((partPath) => directoryIndex.get(partPath))
      .filter((part) => part?.article != null && part?.date != null)
      .toSorted((a, b) => (a?.date ?? '').localeCompare(b?.date ?? ''));
    if (parts.length === 0) {
      continue;
    }

    const first = parts[0];
    const latest = parts[parts.length - 1];
    if (first == null || latest == null || latest.date == null) {
      continue;
    }
    items.push({
      href: first.path,
      title: makeHeading(subPath.split('/').at(-1) ?? subPath),
      date: latest.date,
      description:
        sub.description != null
          ? `${sub.description} — ${parts.length} parts`
          : `${parts.length} parts`,
    });
  }

  return items.toSorted((a, b) => b.date.localeCompare(a.date));
}

export default function ArticlesPage() {
  return (
    <Layout
      height="fill"
      contentWidth={960}
      footer={
        <LayoutFooter hasDivider padding={4}>
          <SiteFooter />
        </LayoutFooter>
      }
      content={
        <LayoutContent padding={8}>
          <VStack gap={6}>
            <VStack gap={2}>
              <Heading level={1}>Articles</Heading>
              <Text type="supporting" color="secondary">
                Essays and notes — topics vary.
              </Text>
            </VStack>
            <ArticleList items={articleIndexItems()} />
          </VStack>
        </LayoutContent>
      }
    />
  );
}
