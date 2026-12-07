import React from 'react';
import { Link } from 'react-router-dom';
import { User } from 'lucide-react';
import type { CTAButton } from '../../types';

export interface AccountButtonProps {
  button?: CTAButton;
  /** `desktop` shows the pill in the nav bar; `mobile` is the full-width row in the mobile menu. */
  placement: 'desktop' | 'mobile';
  onNavigate?: () => void;
}

const BASE =
  'inline-flex items-center justify-center gap-2 border-[1.5px] border-brand-primary rounded-full text-brand-primary text-[13px] font-medium uppercase tracking-wider whitespace-nowrap transition-colors duration-200 hover:bg-brand-primary hover:text-brand-green focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2';

const PLACEMENT: Record<AccountButtonProps['placement'], string> = {
  // Below 1180px the label is hidden so the menu still fits; the aria-label keeps it accessible.
  desktop: 'ml-6 px-5 py-2.5 max-[1180px]:ml-3 max-[1180px]:p-2.5',
  mobile: 'flex mx-2 mt-3 mb-1 px-5 py-3',
};

export const AccountButton: React.FC<AccountButtonProps> = ({ button, placement, onNavigate }) => {
  if (!button?.isVisible || !button.label || !button.url) return null;

  const className = `${BASE} ${PLACEMENT[placement]}`;
  const labelClass = placement === 'desktop' ? 'max-[1180px]:hidden' : undefined;
  const content = (
    <>
      <User size={16} aria-hidden="true" />
      <span className={labelClass}>{button.label}</span>
    </>
  );

  if (button.linkType === 'internal') {
    return (
      <Link to={button.url} onClick={onNavigate} className={className} aria-label={button.label}>
        {content}
      </Link>
    );
  }

  return (
    <a href={button.url} onClick={onNavigate} className={className} aria-label={button.label}>
      {content}
    </a>
  );
};
