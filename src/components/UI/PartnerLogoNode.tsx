import React from 'react';
import type { PartnerLogoItem, SanityImage as SanityImageType } from '../../types';
import { SanityImage } from './SanityImage';
import { resolveImage } from '../../sanity/lib/image';
import cmaLogo from '../../assets/images/clients/cma-logo.png';
import kcbLogo from '../../assets/images/clients/KCB_Bank_Kenya_Limited_logo.png';
import absaLogo from '../../assets/images/clients/absa_logo.png';

const getFallbackLogoByName = (name: string): string => {
  const normalized = name.toLowerCase();
  if (normalized.includes('cma') || normalized.includes('capital markets')) return cmaLogo;
  if (normalized.includes('kcb')) return kcbLogo;
  if (normalized.includes('absa')) return absaLogo;
  return '';
};

export interface PartnerLogoNodeProps {
  partner: PartnerLogoItem;
  /** Classes for the logo image; defaults to the regulators / partners size. */
  imageClassName?: string;
}

const DEFAULT_IMAGE_CLASS = 'h-12 md:h-14 w-auto max-w-[180px] object-contain';

/** A single logo in full colour, linked to the partner's site when a URL is set. */
export const PartnerLogoNode: React.FC<PartnerLogoNodeProps> = ({
  partner,
  imageClassName = DEFAULT_IMAGE_CLASS,
}) => {
  const fallbackSrc = getFallbackLogoByName(partner.name);
  const resolvedSrc = resolveImage(partner.logo, fallbackSrc);
  const imageObj: SanityImageType | undefined =
    partner.logo ?? (fallbackSrc ? { url: fallbackSrc, alt: `${partner.name} logo` } : undefined);

  const content = resolvedSrc ? (
    <SanityImage
      image={imageObj}
      fallback={fallbackSrc}
      sizes="180px"
      alt={partner.logo?.alt ?? `${partner.name} logo`}
      className={imageClassName}
    />
  ) : (
    <span className="text-sm sm:text-base font-semibold uppercase tracking-wider text-brand-primary/70 group-hover:text-brand-primary transition-colors duration-300">
      {partner.name}
    </span>
  );

  if (partner.url) {
    return (
      <a
        href={partner.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${partner.name} (opens in a new tab)`}
        className="group inline-flex items-center justify-center shrink-0 transition-transform duration-300 hover:scale-[1.03] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary/40 focus-visible:ring-offset-4 rounded-sm"
      >
        {content}
      </a>
    );
  }

  return (
    <div title={partner.name} className="group inline-flex items-center justify-center shrink-0">
      {content}
    </div>
  );
};
