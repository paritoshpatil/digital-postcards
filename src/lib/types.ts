export interface Stroke {
  tool: 'pen' | 'eraser';
  color: string;
  size: number;
  points: { x: number; y: number }[];
}

export interface PlacedSticker {
  id: number;
  stickerId: string;
  x: number;
  y: number;
  rotation: number;
}

export interface PostcardData {
  subject: string;
  message: string;
  senderName: string;
  fromLocation: string;
  recipient: string;
  addressLines: string[];
  postalCode: string;
  strokes: Stroke[];
  stickers: PlacedSticker[];
  selectedStamp: string;
  paperTone: string;
  handwritingFont: string;
  date: string;
}

export interface PostcardRow {
  id: string;
  slug: string;
  subject: string;
  message: string;
  sender_name: string;
  from_location: string;
  recipient: string;
  address_lines: string[];
  postal_code: string;
  strokes: Stroke[];
  stickers: PlacedSticker[];
  selected_stamp: string;
  paper_tone: string;
  handwriting_font: string;
  created_at: string;
}
