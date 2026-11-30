import { SiteFooter } from '@/app/site-footer';
import { ArticleList, ArticleListItemData } from '@/components/article-list';
import { directoryIndex } from '@/templates/directory-index.gen';
import { Layout, LayoutContent, LayoutFooter } from '@astryxdesign/core/Layout';
import { Link } from '@astryxdesign/core/Link';
import { VStack } from '@astryxdesign/core/Stack';
import { Heading, Text } from '@astryxdesign/core/Text';

export const metadata = {
  description: 'Essays and notes by EJ Hammond — topics vary.',
};

const LATEST_COUNT = 5;

function latestArticles(): Array<ArticleListItemData> {
  return Array.from(directoryIndex.values())
    .filter((dir) => dir.article != null && dir.date != null)
    .toSorted((a, b) => (b.date ?? '').localeCompare(a.date ?? ''))
    .slice(0, LATEST_COUNT)
    .map((dir) => ({
      href: dir.path,
      title: dir.article?.title ?? dir.path,
      date: dir.date ?? '',
      description: dir.description,
    }));
}

/**
 * Home: identity, the latest articles, and the tools section. The
 * article data comes from the generated directory index (article
 * metadata.json files), so new articles appear here on the next gen.
 */
export default function HomePage() {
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
          <VStack gap={10}>
            <VStack gap={2}>
              <Heading level={1}>EJ Hammond</Heading>
              <Text type="body" color="secondary">
                Staff engineer at Meta, working on Astryx — an open-source
                design system. This is my personal site: essays and notes,
                plus the occasional tool.
              </Text>
            </VStack>
            <VStack gap={4}>
              <Heading level={2}>Latest articles</Heading>
              <ArticleList items={latestArticles()} showDescriptions={false} />
              <Link href="/articles">All articles</Link>
            </VStack>
            <VStack gap={4}>
              <Heading level={2}>Tools</Heading>
              <Text type="body" color="secondary">
                Small utilities I build for myself — some public, some
                behind a login.
              </Text>
              <Link href="/tools">Browse tools</Link>
            </VStack>
          </VStack>
        </LayoutContent>
      }
    />
  );
}
