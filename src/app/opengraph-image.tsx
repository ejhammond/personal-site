import { siteOgImage } from '@/utils/og-image';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const alt = 'Ayhota — essays and notes by EJ Hammond';

export default function Image() {
  return siteOgImage();
}
