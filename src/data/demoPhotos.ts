// AI-generated photos for the fictional demo sites. Files live in
// src/assets/demos/ named {slug}-hero.png and {slug}-about.png.
// Swap a file (same name, any of png/jpg/webp) to change a photo.
import type { ImageMetadata } from 'astro';
import type { DemoKind } from './demos';

const files = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/demos/*.{png,jpg,jpeg,webp}',
  { eager: true },
);

export type DemoPhotoSlot = 'hero' | 'about';

export const DEMO_PHOTO_ALT: Record<DemoKind, Record<DemoPhotoSlot, string>> = {
  cafe: {
    hero: 'A latte on a wooden table in a cosy café, with pastries and cakes on the counter behind',
    about: 'A barista pouring latte art into a ceramic cup',
  },
  trades: {
    hero: 'A plumber in a navy uniform fitting new pipework under a bathroom sink',
    about: 'Plumbing tools and copper fittings laid out on a canvas cloth',
  },
  salon: {
    hero: 'A calm salon interior with two styling chairs, round mirrors and plants',
    about: 'A client with freshly styled wavy brown hair sitting in a sage green salon chair',
  },
};

export function demoPhoto(kind: DemoKind, slot: DemoPhotoSlot): ImageMetadata | undefined {
  const key = Object.keys(files).find((p) => new RegExp(`/${kind}-${slot}\\.\\w+$`).test(p));
  return key ? files[key].default : undefined;
}
