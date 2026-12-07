import React from 'react';
import type { PartnerLogoItem } from '../../types';
import { PartnerLogoNode } from './PartnerLogoNode';

export interface ClientsSectionProps {
  heading?: string;
  clients?: PartnerLogoItem[];
}

/** "Our Clients" logo grid, in full colour. Renders nothing until at least one logo is added in the CMS. */
export const ClientsSection: React.FC<ClientsSectionProps> = ({ heading, clients = [] }) => {
  const visibleClients = clients.filter((c) => c.isVisible !== false);
  if (visibleClients.length === 0) return null;

  return (
    <section
      id="clients"
      aria-labelledby="clients-heading"
      className="bg-white border-b border-gray-100 pt-10 pb-12 md:pt-14 md:pb-16 w-full"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2
          id="clients-heading"
          className="text-[26px] leading-[1.3] tracking-tight font-medium text-brand-primary text-center mb-7"
        >
          {heading ?? 'Our Clients'}
        </h2>
        <ul className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3.5 md:gap-5">
          {visibleClients.map((client, idx) => (
            <li
              key={`${client.name}-${String(idx)}`}
              className="flex items-center justify-center h-[88px] md:h-[104px] rounded-xl border border-[#dbe7e5] bg-white px-4"
            >
              <PartnerLogoNode partner={client} imageClassName="max-h-12 md:max-h-14 w-auto max-w-full object-contain" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
