import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { CTAButton } from '../../types';

export interface ServiceCtaCardProps {
  heading: string;
  button: CTAButton;
}

const BUTTON_CLASS =
  'group mt-2 inline-flex w-full sm:w-auto items-center justify-center gap-2.5 hover:gap-3.5 bg-brand-green text-brand-primary rounded-full px-5 py-[15px] sm:px-7 sm:py-4 text-xs sm:text-sm font-bold uppercase tracking-[0.06em] text-center transition-all duration-200 hover:bg-[#c4ebac]';

/** Service-specific call to action shown at the end of a service article. */
export const ServiceCtaCard: React.FC<ServiceCtaCardProps> = ({ heading, button }) => {
  const content = (
    <>
      {button.label}
      <ArrowRight size={18} aria-hidden="true" />
    </>
  );

  return (
    <div className="bg-gradient-to-br from-[#005b5c] to-[#002e2e] rounded-3xl px-6 py-7 sm:px-10 sm:py-9 text-white flex flex-col items-start gap-3">
      <h3 className="text-xl sm:text-2xl leading-snug font-medium text-white max-w-xl">{heading}</h3>
      {button.linkType === 'internal' ? (
        <Link to={button.url} className={BUTTON_CLASS}>
          {content}
        </Link>
      ) : (
        <a href={button.url} className={BUTTON_CLASS}>
          {content}
        </a>
      )}
    </div>
  );
};
