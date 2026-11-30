import { ImageResponse } from 'next/og';
import { parseDateString } from './date';

/**
 * Shared renderers for the social-preview (Open Graph / Twitter) images.
 * The root opengraph-image.tsx uses siteOgImage; the per-article
 * opengraph-image.gen.tsx files (written by scripts/gen-articles.ts) use
 * articleOgImage so every article's preview shows its own title.
 */

export const ogImageSize = { width: 1200, height: 630 };
export const ogImageContentType = 'image/png';

const BRAND = '#385170';
const INK = '#171a1f';
const MUTED = '#5c6672';
const PAPER = '#fafafa';

function Card({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: PAPER,
      }}
    >
      <div style={{ height: 14, backgroundColor: BRAND, display: 'flex' }} />
      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '54px 72px 60px',
        }}
      >
        {children}
      </div>
    </div>
  );
}

function Wordmark() {
  return (
    <div
      style={{
        display: 'flex',
        fontSize: 30,
        fontWeight: 700,
        letterSpacing: 6,
        color: BRAND,
      }}
    >
      AYHOTA
    </div>
  );
}

export function articleOgImage({
  title,
  date,
}: {
  title: string;
  date: string;
}) {
  const formattedDate = parseDateString(date).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
  const titleFontSize = title.length > 80 ? 46 : title.length > 50 ? 54 : 64;

  return new ImageResponse(
    <Card>
      <Wordmark />
      <div
        style={{
          display: 'flex',
          fontSize: titleFontSize,
          fontWeight: 700,
          lineHeight: 1.12,
          color: INK,
        }}
      >
        {title}
      </div>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          width: '100%',
          fontSize: 28,
          color: MUTED,
        }}
      >
        <div style={{ display: 'flex' }}>{formattedDate}</div>
        <div style={{ display: 'flex', color: BRAND, fontWeight: 600 }}>
          ayhota.com
        </div>
      </div>
    </Card>,
    { ...ogImageSize },
  );
}

export function siteOgImage() {
  return new ImageResponse(
    <Card>
      <Wordmark />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        <div
          style={{
            display: 'flex',
            fontSize: 76,
            fontWeight: 700,
            color: INK,
          }}
        >
          Ayhota
        </div>
        <div style={{ display: 'flex', fontSize: 34, color: MUTED }}>
          Essays and notes by EJ Hammond — topics vary.
        </div>
      </div>
      <div
        style={{
          display: 'flex',
          justifyContent: 'flex-end',
          width: '100%',
          fontSize: 28,
          color: BRAND,
          fontWeight: 600,
        }}
      >
        ayhota.com
      </div>
    </Card>,
    { ...ogImageSize },
  );
}
