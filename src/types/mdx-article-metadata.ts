export type ArticleSeriesPart = Readonly<{
  title: string;
  uriPath: string;
  date: string;
}>;

/**
 * A series is a folder directly under /articles holding two or more
 * articles (e.g. /articles/redux). Parts are ordered by date, first
 * part first. Computed by scripts/gen-articles.ts from the directory
 * index and embedded in each part's metadata.
 */
export type ArticleSeries = Readonly<{
  title: string;
  parts: ReadonlyArray<ArticleSeriesPart>;
}>;

export type MDXArticleMetadata = Readonly<{
  articleKey: string;
  title: string;
  description: string;
  author: string;
  date: string;
  tags: ReadonlyArray<string>;
  repoPath: string;
  uriPath: string;
  series?: ArticleSeries;
}>;
