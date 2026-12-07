import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import logoPrimary from '../../assets/logos/primary.png';
import { AccountButton } from './AccountButton';

import { useSanityPage } from '../../sanity/hooks/useSanityPage';
import { usePageVisibility } from '../../sanity/hooks/usePageVisibility';
import { SITE_SETTINGS_QUERY } from '../../sanity/lib/queries';
import { siteSettingsDefaults } from '../../sanity/defaults/siteSettings';
import { resolveImage } from '../../sanity/lib/image';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { data } = useSanityPage(SITE_SETTINGS_QUERY, siteSettingsDefaults);
  const { isPathHidden } = usePageVisibility();

  const navItems = data.navItems?.length ? data.navItems : (siteSettingsDefaults.navItems ?? []);
  // Drop items switched off in Site Settings and items whose page is disabled in the CMS.
  const visibleNavItems = navItems.filter(
    (item) => item.isVisible !== false && !isPathHidden(item.path)
  );
  const logoUrl = resolveImage(data.primaryLogo, logoPrimary);
  // Unset in the CMS comes back as null, so fall back to the default; hide it with the "Show Button" toggle.
  const accountButton = data.accountButton ?? siteSettingsDefaults.accountButton;

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm print:hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <img 
              src={logoUrl} 
              alt={data.primaryLogo?.alt ?? "Alpha Asset Managers Logo"} 
              className="h-10 sm:h-12 w-auto object-contain"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex md:space-x-4 lg:space-x-8 items-center">
            {visibleNavItems.map((item) => (
              item.isDisabled ? (
                <span
                  key={item.path}
                  className="px-6 py-2.5 text-[13px] uppercase tracking-wider text-brand-grayText opacity-60 cursor-not-allowed"
                  title="Coming Soon"
                >
                  {item.label}
                </span>
              ) : (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    `px-6 py-2.5 text-[13px] uppercase tracking-wider transition-colors duration-200 ${
                      isActive
                        ? 'bg-brand-primary text-brand-green font-medium'
                        : 'text-brand-grayText hover:text-brand-primary font-normal'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              )
            ))}
            <AccountButton button={accountButton} placement="desktop" />
          </nav>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => { setIsOpen(!isOpen); }}
              type="button"
              className="inline-flex items-center justify-center p-2 rounded-md text-brand-dark hover:text-brand-primary hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-brand-primary"
              aria-controls="mobile-menu"
              aria-expanded={isOpen}
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? <X className="block h-6 w-6" /> : <Menu className="block h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div 
        className={`md:hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0 overflow-hidden'}`}
        id="mobile-menu"
      >
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t border-gray-100 shadow-lg">
          {visibleNavItems.map((item) => (
            item.isDisabled ? (
              <span
                key={item.path}
                className="block px-4 py-3 text-[13px] uppercase tracking-wider text-brand-grayText opacity-60 cursor-not-allowed"
                title="Coming Soon"
              >
                {item.label}
              </span>
            ) : (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => { setIsOpen(false); }}
                className={({ isActive }) =>
                  `block px-4 py-3 text-[13px] uppercase tracking-wider transition-colors duration-200 ${
                    isActive
                      ? 'bg-brand-primary text-brand-green font-medium'
                      : 'text-brand-grayText hover:text-brand-primary font-normal'
                  }`
                }
              >
                {item.label}
              </NavLink>
            )
          ))}
          <AccountButton
            button={accountButton}
            placement="mobile"
            onNavigate={() => { setIsOpen(false); }}
          />
          {/* <a
            href="/studio"
            onClick={() => { setIsOpen(false); }}
            className="block px-4 py-3 text-[13px] uppercase tracking-wider text-brand-grayText opacity-40 hover:opacity-100 hover:text-brand-primary font-normal transition-all duration-200"
          >
            Studio
          </a> */}
        </div>
      </div>
    </header>
  );
};
