import { createImageUrlBuilder } from '@sanity/image-url';
import { sanityClient } from './client';
import type { SanityImage } from '../../types';

const imageBuilder = createImageUrlBuilder(sanityClient);

export const urlForImage = (source: Parameters<typeof imageBuilder.image>[0]) => {
  return imageBuilder.image(source).auto('format').fit('max').quality(100);
};

export const resolveImage = (imgObj?: SanityImage | null, fallback = ''): string => {
  if (!imgObj) return fallback;
  if (imgObj.image) return urlForImage(imgObj.image).url();
  if (imgObj.url) return imgObj.url;
  if (imgObj.asset?.url) return imgObj.asset.url;
  return fallback;
};

/** 1200x630 JPEG crop for Open Graph / Twitter cards. */
export const urlForOgImage = (source: Parameters<typeof imageBuilder.image>[0]): string => {
  return imageBuilder.image(source).width(1200).height(630).fit('crop').format('jpg').quality(85).url();
};

export const resolveOgImage = (imgObj?: SanityImage | null): string | undefined => {
  if (!imgObj) return undefined;
  if (imgObj.image) return urlForOgImage(imgObj.image);
  return imgObj.url ?? imgObj.asset?.url ?? undefined;
};
