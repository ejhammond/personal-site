import { SiteFooter } from '@/app/site-footer';
import { Layout, LayoutContent, LayoutFooter } from '@astryxdesign/core/Layout';
import { VStack } from '@astryxdesign/core/Stack';
import { Heading, Text } from '@astryxdesign/core/Text';

export const metadata = {
  title: 'Tools',
  description: 'Interactive mini-apps by EJ Hammond.',
};

/**
 * The tools index. Hand-written (not generated) — new tools register here
 * as they are built. Some tools are public, some are auth-gated; the
 * Supabase auth stack in src/supabase + src/app/auth is the gate.
 */
export default function ToolsPage() {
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
          <VStack gap={4}>
            <Heading level={1}>Tools</Heading>
            <Text type="supporting" color="secondary">
              Nothing here yet. Interactive mini-apps live here as I build
              them — some public, some behind a login.
            </Text>
          </VStack>
        </LayoutContent>
      }
    />
  );
}
