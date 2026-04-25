'use client';

import RecipientOverlay from '@/components/ui/RecipientOverlay';
import type { PostcardData } from '@/lib/types';

export default function RecipientPageClient({ postcardData }: { postcardData: PostcardData }) {
  return <RecipientOverlay postcardData={postcardData} isFullPage />;
}
