import './mdx.css';

import React from 'react';

import { MDXArticleMetadata } from '@/types/mdx-article-metadata';
import { parseDateString } from '@/utils/date';
import profileImage from '@/images/profile-pic.jpeg';
import { SiteFooter } from '@/app/site-footer';
import { Avatar } from '@astryxdesign/core/Avatar';
import { Divider } from '@astryxdesign/core/Divider';
import { Layout, LayoutContent, LayoutFooter } from '@astryxdesign/core/Layout';
import { Link } from '@astryxdesign/core/Link';
import { List, ListItem } from '@astryxdesign/core/List';
import { HStack, VStack } from '@astryxdesign/core/Stack';
import { Heading, Text } from '@astryxdesign/core/Text';

const GITHUB_USERNAME = 'ejhammond';
const GITHUB_REPO_NAME = 'personal-site';
const GITHUB_MAIN_BRANCH = 'main';

/**
 * This "layout" is different from the standard Next layouts/templates. Rather
 * than having Next implicitly add a layout to our MDX content, we run a
 * build-time script to generate pages which wraps each page in this layout
 * "manually".
 *
 * The alternative is to use Next's dynamic route segments
 */
export function MDXTemplate({
  title,
  date,
  repoPath,
  uriPath,
  series,
  children,
}: MDXArticleMetadata & Readonly<{ children: React.ReactNode }>) {
  const editOnGitHubURL = `https://github.com/${GITHUB_USERNAME}/${GITHUB_REPO_NAME}/edit/${GITHUB_MAIN_BRANCH}${repoPath}`;

  const parsedDate = parseDateString(date);

  // Series navigation: readers usually land on a part directly, so the
  // article carries the series index up front (jump to any part) and a
  // next-part link at the end. There is deliberately no back link —
  // articles are arrived at by direct link, not by drilling down.
  const seriesIndex =
    series == null
      ? -1
      : series.parts.findIndex((part) => part.uriPath === uriPath);
  const nextPart =
    series != null && seriesIndex >= 0
      ? series.parts[seriesIndex + 1]
      : undefined;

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
          <VStack gap={8}>
            <VStack gap={2}>
              <Heading level={1}>{title}</Heading>
              <Text type="supporting" color="secondary">
                {parsedDate.toLocaleDateString('en-US', {
                  month: 'long',
                  year: 'numeric',
                })}
              </Text>
            </VStack>
            {series != null && (
              <VStack gap={3}>
                <Heading level={3}>{series.title} series</Heading>
                <List listStyle="decimal" hasDividers edge="flush">
                  {series.parts.map((part) => (
                    <ListItem
                      key={part.uriPath}
                      href={part.uriPath}
                      label={part.title}
                      isSelected={part.uriPath === uriPath}
                      endContent={
                        <Text type="supporting" color="secondary">
                          {parseDateString(part.date).toLocaleDateString(
                            'en-US',
                            { month: 'long', year: 'numeric' },
                          )}
                        </Text>
                      }
                    />
                  ))}
                </List>
              </VStack>
            )}
            <article className="mdx">{children}</article>
            {nextPart != null && (
              <VStack gap={3}>
                <Divider />
                <HStack gap={2} vAlign="center">
                  <Text type="supporting" color="secondary">
                    Next in series
                  </Text>
                  <Link href={nextPart.uriPath}>{nextPart.title}</Link>
                </HStack>
              </VStack>
            )}
            <VStack gap={4}>
              <Link href={editOnGitHubURL}>Edit on GitHub</Link>
              <Divider />
              <HStack gap={3} vAlign="center">
                <Avatar
                  src={profileImage.src}
                  name="EJ Hammond"
                  alt="EJ Hammond profile"
                  size={48}
                />
                <VStack gap={0}>
                  <Text weight="semibold">EJ Hammond</Text>
                  <Link href={`https://twitter.com/ejhammond`}>@ejhammond</Link>
                </VStack>
              </HStack>
            </VStack>
          </VStack>
        </LayoutContent>
      }
    />
  );
}
