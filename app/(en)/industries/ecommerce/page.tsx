import type { Metadata } from 'next';
import { en } from '@/content/en';
import { enBlocks } from '@/content/pages/en-blocks';
import { buildMetadata } from '@/lib/meta';
import BlockPageView from '@/components/BlockPageView';

const PAGE_ID = 'industry-ecommerce' as const;
const p = enBlocks[PAGE_ID];

export const metadata: Metadata = buildMetadata(PAGE_ID, 'en', p.meta);

export default function Page() {
  return <BlockPageView pageId={PAGE_ID} c={en} p={p} />;
}
