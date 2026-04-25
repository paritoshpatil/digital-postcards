import StampTiger from './StampTiger';
import StampMountain from './StampMountain';
import StampBird from './StampBird';
import StampLighthouse from './StampLighthouse';
import StampFlower from './StampFlower';
import { ComponentType } from 'react';

export interface StampDef {
  id: string;
  name: string;
  value: string;
  Component: ComponentType<{ size?: number }>;
}

export const STAMPS: StampDef[] = [
  { id: 'tiger', name: 'Royal Tiger', value: '15', Component: StampTiger },
  { id: 'mountain', name: 'Highlands', value: '25', Component: StampMountain },
  { id: 'bird', name: 'Avian Mail', value: '10', Component: StampBird },
  { id: 'lighthouse', name: 'Coastal', value: '20', Component: StampLighthouse },
  { id: 'flower', name: 'Botanical', value: '30', Component: StampFlower },
];

export { StampTiger, StampMountain, StampBird, StampLighthouse, StampFlower };
