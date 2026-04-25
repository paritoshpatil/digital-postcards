import { ComponentType } from 'react';
import StickerHeart from './StickerHeart';
import StickerCake from './StickerCake';
import StickerPlane from './StickerPlane';
import StickerMountain from './StickerMountain';
import StickerCoffee from './StickerCoffee';
import StickerSun from './StickerSun';
import StickerStar from './StickerStar';
import StickerFlower from './StickerFlower';
import StickerGhost from './StickerGhost';
import StickerCat from './StickerCat';

export interface StickerDef {
  id: string;
  label: string;
  Comp: ComponentType;
}

export const HAND_STICKERS: StickerDef[] = [
  { id: 'heart', label: 'love', Comp: StickerHeart },
  { id: 'cake', label: 'birthday', Comp: StickerCake },
  { id: 'plane', label: 'travel', Comp: StickerPlane },
  { id: 'mountain', label: 'nature', Comp: StickerMountain },
  { id: 'coffee', label: 'coffee', Comp: StickerCoffee },
  { id: 'sun', label: 'sunny', Comp: StickerSun },
  { id: 'star', label: 'star', Comp: StickerStar },
  { id: 'flower', label: 'bloom', Comp: StickerFlower },
  { id: 'ghost', label: 'boo', Comp: StickerGhost },
  { id: 'cat', label: 'kitty', Comp: StickerCat },
];
