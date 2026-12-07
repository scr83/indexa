import type { Metadata } from 'next';
import { sr } from '@/content/sr';
import { srBlocks } from '@/content/pages/sr-blocks';
import { buildMetadata } from '@/lib/meta';
import BlockPageView from '@/components/BlockPageView';

const PAGE_ID = 'industry-ecommerce' as const;
const p = srBlocks[PAGE_ID];

export const metadata: Metadata = buildMetadata(PAGE_ID, 'sr', p.meta);

export default function Page() {
  return <BlockPageView pageId={PAGE_ID} c={sr} p={p} />;
}
