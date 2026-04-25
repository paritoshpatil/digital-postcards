import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import type { PostcardRow } from '@/lib/types';
import { getSupabase } from '@/lib/supabase';
import RecipientPageClient from './RecipientPageClient';

async function getPostcard(slug: string): Promise<PostcardRow | null> {
  const { data, error } = await getSupabase()
    .from('postcards')
    .select('*')
    .eq('slug', slug)
    .single();

  if (error || !data) return null;
  return data as PostcardRow;
}

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const postcard = await getPostcard(slug);

  if (!postcard) {
    return { title: 'Postcard not found' };
  }

  return {
    title: `You've got post from ${postcard.sender_name || 'someone special'}`,
    description: postcard.subject || 'A handwritten digital postcard',
    openGraph: {
      title: "You've got post.",
      description: `${postcard.sender_name || 'Someone'} sent you a postcard${postcard.from_location ? ` from ${postcard.from_location}` : ''}`,
    },
  };
}

export default async function RecipientPage({ params }: PageProps) {
  const { slug } = await params;
  const postcard = await getPostcard(slug);

  if (!postcard) {
    notFound();
  }

  const postcardData = {
    subject: postcard.subject,
    message: postcard.message,
    senderName: postcard.sender_name,
    fromLocation: postcard.from_location,
    recipient: postcard.recipient,
    addressLines: postcard.address_lines,
    postalCode: postcard.postal_code,
    strokes: postcard.strokes,
    stickers: postcard.stickers,
    selectedStamp: postcard.selected_stamp,
    paperTone: postcard.paper_tone,
    handwritingFont: postcard.handwriting_font,
    date: new Date(postcard.created_at).toLocaleDateString('en-GB', {
      day: '2-digit', month: 'short', year: 'numeric',
    }).toUpperCase(),
  };

  return <RecipientPageClient postcardData={postcardData} />;
}
