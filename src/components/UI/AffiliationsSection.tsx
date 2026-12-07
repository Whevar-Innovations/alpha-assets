import React from 'react';
import type { LogoGroupData } from '../../types';
import { PartnerLogoNode } from './PartnerLogoNode';
import { formatCMSLines } from '../../utils/formatText';

export interface AffiliationsSectionProps {
  regulators?: LogoGroupData;
  partners?: LogoGroupData;
}

interface LogoColumnProps {
  id: string;
  group: LogoGroupData;
  className: string;
}

const LogoColumn: React.FC<LogoColumnProps> = ({ id, group, className }) => {
  const logos = (group.logos ?? []).filter((p) => p.isVisible !== false).slice(0, 5);

  return (
    <div className={className}>
      {group.heading?.trim() && (
        <h2 id={id} className="text-[26px] leading-[1.3] tracking-tight font-medium text-brand-primary mb-2">
          {group.heading}
        </h2>
      )}
      {group.description?.trim() && (
        <p className="text-brand-gray/75 leading-relaxed max-w-[30rem] mb-7 mx-auto md:mx-0 whitespace-pre-line">
          {formatCMSLines(group.description)}
        </p>
      )}
      {logos.length > 0 && (
        <ul
          aria-labelledby={group.heading?.trim() ? id : undefined}
          className="flex flex-wrap items-center justify-center md:justify-start gap-x-10 gap-y-5"
        >
          {logos.map((partner, idx) => (
            <li key={`${partner.name}-${String(idx)}`} className="flex items-center">
              <PartnerLogoNode partner={partner} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

const hasContent = (group?: LogoGroupData): group is LogoGroupData => {
  if (!group) return false;
  const hasHeading = Boolean(group.heading?.trim());
  const hasLogos = (group.logos ?? []).some((p) => p.isVisible !== false);
  return hasHeading || hasLogos;
};

/** Regulators and partners side by side (stacked on mobile), each with room for 5 logos. */
export const AffiliationsSection: React.FC<AffiliationsSectionProps> = ({ regulators, partners }) => {
  const groups = [
    { id: 'regulators-heading', group: regulators },
    { id: 'partners-heading', group: partners },
  ].filter((g): g is { id: string; group: LogoGroupData } => hasContent(g.group));

  if (groups.length === 0) return null;

  return (
    <section
      aria-label="Our regulators and partners"
      className="bg-white border-t border-b border-gray-100 py-10 md:py-14 w-full"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`grid grid-cols-1 ${groups.length > 1 ? 'md:grid-cols-2' : ''}`}>
          {groups.map(({ id, group }, idx) => {
            const isFirst = idx === 0;
            const hasSibling = groups.length > 1;
            const spacing = hasSibling
              ? isFirst
                ? 'text-center md:text-left pb-8 mb-8 border-b border-[#dbe7e5] md:pb-0 md:mb-0 md:border-b-0 md:border-r md:pr-12'
                : 'text-center md:text-left md:pl-12'
              : 'text-center md:text-left';
            return <LogoColumn key={id} id={id} group={group} className={`${spacing} md:py-2`} />;
          })}
        </div>
      </div>
    </section>
  );
};
