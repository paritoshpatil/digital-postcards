import { NextResponse } from 'next/server';
import { nanoid } from 'nanoid';
import { getSupabase } from '@/lib/supabase';

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const slug = nanoid(8);

    const { error } = await getSupabase().from('postcards').insert({
      slug,
      subject: body.subject || '',
      message: body.message || '',
      sender_name: body.senderName || '',
      from_location: body.fromLocation || '',
      recipient: body.recipient || '',
      address_lines: body.addressLines || [],
      postal_code: body.postalCode || '',
      strokes: body.strokes || [],
      stickers: body.stickers || [],
      selected_stamp: body.selectedStamp || 'tiger',
      paper_tone: body.paperTone || 'kraft',
      handwriting_font: body.handwritingFont || 'Caveat',
    });

    if (error) {
      console.error('Supabase insert error:', error);
      return NextResponse.json({ error: 'Failed to save postcard' }, { status: 500 });
    }

    return NextResponse.json({ slug }, { status: 201 });
  } catch (err) {
    console.error('API error:', err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
