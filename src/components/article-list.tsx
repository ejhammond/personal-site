import { parseDateString } from '@/utils/date';
import { List, ListItem } from '@astryxdesign/core/List';
import { Text } from '@astryxdesign/core/Text';

export type ArticleListItemData = Readonly<{
  href: string;
  title: string;
  /** Publish date, YYYY-MM-DD. */
  date: string;
  description?: string;
}>;

function formatDate(date: string): string {
  return parseDateString(date).toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  });
}

/**
 * Chronological article rows: title (the row is the link), optional
 * description, date at the end. Shared by the home page (titles only)
 * and the articles index (with descriptions).
 */
export function ArticleList({
  items,
  showDescriptions = true,
}: Readonly<{
  items: ReadonlyArray<ArticleListItemData>;
  showDescriptions?: boolean;
}>) {
  return (
    <List hasDividers edge="flush">
      {items.map((item) => (
        <ListItem
          key={item.href}
          href={item.href}
          label={item.title}
          description={showDescriptions ? item.description : undefined}
          endContent={
            <Text type="supporting" color="secondary">
              {formatDate(item.date)}
            </Text>
          }
        />
      ))}
    </List>
  );
}
