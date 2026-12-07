import React, { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import bannerBg from '../assets/images/banner_bg.jpg';
import { Phone, Mail, MapPin, Clock, CheckCircle, Loader2, AlertCircle, ChevronDown } from 'lucide-react';
import { SEO } from '../components/SEO';
import { Button } from '../components/UI/Button';
import { FooterCTA } from '../components/UI/FooterCTA';
import { PhoneInput } from '../components/UI/PhoneInput';
import { DEFAULT_COUNTRY_ISO, findCountry } from '../data/countries';
import { countryOrDefault, detectCountryIso, formatInternationalPhone } from '../utils/phone';

import { useSanityPage } from '../sanity/hooks/useSanityPage';
import { CONTACT_QUERY, SITE_SETTINGS_QUERY } from '../sanity/lib/queries';
import { contactDefaults } from '../sanity/defaults/contact';
import { siteSettingsDefaults } from '../sanity/defaults/siteSettings';
import { resolveImage } from '../sanity/lib/image';

import { submitFormData } from '../utils/formSubmission';

const FIELD_CLASS =
  'w-full h-[50px] px-4 py-0 bg-white border-[1.5px] border-[#5f7f79] rounded-lg text-[16px] leading-6 font-normal text-brand-dark placeholder:text-[#66706e] placeholder:font-light transition-[border-color,box-shadow] duration-150 hover:border-brand-primary focus:outline-none focus:border-brand-primary focus:shadow-[0_0_0_4px_rgba(176,222,150,0.75)] [&:user-invalid]:border-[#b42318] [&:user-invalid]:shadow-[0_0_0_3px_rgba(180,35,24,0.15)] disabled:opacity-60 disabled:cursor-not-allowed';

const LABEL_CLASS = 'block text-xs font-bold uppercase tracking-[0.08em] text-brand-dark';

const SERVICE_LABELS: Record<string, string> = {
  'general': 'General Enquiry',
  'separately-managed-accounts': 'Separately Managed Accounts',
  'advisory-capital-solutions': 'Advisory & Capital Solutions',
  'direct-lending-fund': 'Direct Lending Fund',
  'private-equity': 'Private Equity',
  'unit-trusts': 'Unit Trusts',
  'pension-retirement': 'Pension & Retirement Mandates',
};

export const Contact: React.FC = () => {
  const navigate = useNavigate();
  const { data: pageData, isLoading: isPageLoading } = useSanityPage(CONTACT_QUERY, contactDefaults);
  const { data: siteSettings, isLoading: isSettingsLoading } = useSanityPage(SITE_SETTINGS_QUERY, siteSettingsDefaults);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'general',
    message: '',
    _honey: '',
  });

  const [phoneCountryIso, setPhoneCountryIso] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const configuredIso = findCountry(pageData.defaultPhoneCountry)?.iso ?? DEFAULT_COUNTRY_ISO;
  const phoneCountry = countryOrDefault(phoneCountryIso ?? detectCountryIso(configuredIso), configuredIso);

  if (isPageLoading || isSettingsLoading) {
    return <ContactSkeleton />;
  }

  if (pageData.pageVisible === false) {
    return <Navigate to="/" replace />;
  }

  const handleSubmit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setErrorMessage('Please fill in all required fields.');
      return;
    }

    setIsSubmitting(true);
    setErrorMessage(null);

    const targetEmail = siteSettings.contactInfo?.email ?? 'invest@alphaeastafrica.com';
    const selectedServiceName = SERVICE_LABELS[formData.service] ?? formData.service;
    const phoneValue = formatInternationalPhone(phoneCountry, formData.phone) || 'Not provided';

    const result = await submitFormData(targetEmail, {
      name: formData.name.trim(),
      email: formData.email.trim(),
      phone: phoneValue,
      service: selectedServiceName,
      message: formData.message.trim(),
      _honey: formData._honey,
      _subject: `New Contact Enquiry: ${formData.name.trim()} (${selectedServiceName})`,
    });

    if (result.success) {
      setSubmitted(true);
    } else {
      setErrorMessage(
        result.message ??
          `Unable to submit your message. Please try again or email us directly at ${targetEmail}.`
      );
    }
    setIsSubmitting(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
    if (errorMessage) {
      setErrorMessage(null);
    }
  };

  const hero = pageData.hero ?? contactDefaults.hero;
  const heroVisible = pageData.heroVisible ?? true;
  const contactVisible = pageData.contactVisible ?? true;
  const formVisible = pageData.formVisible ?? true;

  const bgImgUrl = resolveImage(hero?.backgroundImage, bannerBg);

  // Use contact info from site settings unless overridden (we don't have overrides in this schema, so we just use siteSettings)
  const contactInfo = siteSettings.contactInfo;

  return (
    <div className="flex flex-col min-h-screen">
      <SEO 
        title={pageData.seo?.metaTitle} 
        description={pageData.seo?.metaDescription} 
        ogImage={pageData.seo?.ogImage} 
        preloadImage={bgImgUrl}
      />
      
      {/* Hero Banner — matches About / Invest style */}
      {heroVisible && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-4 sm:mt-8 w-full">
          <section
            className="relative h-52 sm:h-64 md:h-72 flex items-center justify-center overflow-hidden rounded-2xl md:rounded-[28px]"
            style={{
              backgroundImage: `linear-gradient(rgba(0, 56, 46, 0.78), rgba(0, 56, 46, 0.78)), url(${bgImgUrl})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          >
            <div className="flex flex-col items-center gap-6 text-center px-4">
              <h1 className="text-4xl sm:text-5xl font-medium text-white tracking-tight">
                {hero?.heading}
              </h1>
              {hero?.ctaButton?.isVisible && hero.ctaButton.label && (
                <Button
                  variant={hero.ctaButton.variant}
                  onClick={() => {
                    const cta = hero.ctaButton;
                    if (cta) {
                      if (cta.linkType === 'external') {
                        window.open(cta.url, '_blank');
                      } else {
                        void navigate(cta.url);
                      }
                    }
                  }}
                >
                  {hero.ctaButton.label}
                </Button>
              )}
            </div>
          </section>
        </div>
      )}


      {/* Main Two-Column Contact Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-6xl mx-auto">
            
            {/* Left Column: Contact details & Mock Map */}
            {contactVisible && (
              <div className="lg:col-span-5 space-y-10">
                
                {(Boolean(pageData.contactHeading) || Boolean(pageData.contactSubtext)) && (
                <div className="space-y-6">
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-dark leading-tight whitespace-pre-line">
                    {pageData.contactHeading}
                  </h2>
                  <p className="text-sm sm:text-base text-teal-900 leading-relaxed font-light whitespace-pre-line">
                    {pageData.contactSubtext}
                  </p>
                </div>
                )}

                {/* Contacts info list */}
                <div className="space-y-6">
                  {contactInfo?.address && (
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full bg-brand-cardBg flex items-center justify-center shrink-0 text-brand-primary">
                        <MapPin size={18} />
                      </div>
                      <div>
                        <h3 className="text-sm font-extrabold text-brand-dark uppercase tracking-wider mb-1">Office Location</h3>
                        <p className="text-sm text-teal-900 font-light leading-relaxed whitespace-pre-line">
                          {contactInfo.address}
                        </p>
                      </div>
                    </div>
                  )}

                  {contactInfo?.phone && (
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full bg-brand-cardBg flex items-center justify-center shrink-0 text-brand-primary">
                        <Phone size={18} />
                      </div>
                      <div>
                        <h3 className="text-sm font-extrabold text-brand-dark uppercase tracking-wider mb-1">Call Us</h3>
                        <p className="text-sm text-teal-900 font-light hover:text-brand-primary transition-colors duration-150">
                          <a href={`tel:${contactInfo.phone.replace(/[^0-9+]/g, '')}`}>{contactInfo.phone}</a>
                        </p>
                      </div>
                    </div>
                  )}

                  {contactInfo?.email && (
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full bg-brand-cardBg flex items-center justify-center shrink-0 text-brand-primary">
                        <Mail size={18} />
                      </div>
                      <div>
                        <h3 className="text-sm font-extrabold text-brand-dark uppercase tracking-wider mb-1">Email</h3>
                        <p className="text-sm text-teal-900 font-light hover:text-brand-primary transition-colors duration-150">
                          <a href={`mailto:${contactInfo.email}`}>{contactInfo.email}</a>
                        </p>
                      </div>
                    </div>
                  )}

                  {contactInfo?.officeHours && (
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full bg-brand-cardBg flex items-center justify-center shrink-0 text-brand-primary">
                        <Clock size={18} />
                      </div>
                      <div>
                        <h3 className="text-sm font-extrabold text-brand-dark uppercase tracking-wider mb-1">Office Hours</h3>
                        <p className="text-sm text-teal-900 font-light leading-relaxed whitespace-pre-line">
                          {contactInfo.officeHours}
                        </p>
                      </div>
                    </div>
                  )}

                </div>

                {/* Styled CSS Map representation */}
                <div className="relative w-full h-[220px] rounded-lg overflow-hidden border border-gray-150 bg-gray-50 flex items-center justify-center shadow-inner">
                  <svg className="absolute inset-0 w-full h-full text-teal-900 opacity-5" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                      <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                        <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1" />
                      </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#grid)" />
                    <path d="M-50,110 C150,90 250,180 450,140" fill="none" stroke="currentColor" strokeWidth="6" />
                    <path d="M120,-50 C140,150 90,250 160,450" fill="none" stroke="currentColor" strokeWidth="4" />
                    <circle cx="130" cy="140" r="16" fill="#005b5c" />
                  </svg>
                  
                  <div className="relative z-10 bg-white border border-brand-primary px-4 py-2.5 rounded shadow flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-brand-green animate-ping shrink-0" />
                    <div>
                      <p className="text-[10px] font-extrabold uppercase tracking-widest text-brand-primary">KAMPALA OFFICE</p>
                      <p className="text-xs font-bold text-brand-dark">Alpha Asset Managers Ltd.</p>
                    </div>
                  </div>
                </div>

              </div>
            )}

            {/* Right Column: Interactive Form Card */}
            {formVisible && (
              <div className="lg:col-span-7">
                <div className="bg-[#eaf3ec] rounded-[1.25rem] px-[18px] py-[26px] sm:p-10">
                  
                  {submitted ? (
                    <div className="text-center py-12 space-y-6 animate-fadeIn">
                      <div className="w-16 h-16 rounded-full bg-brand-faqBg text-brand-primary flex items-center justify-center mx-auto shadow-sm">
                        <CheckCircle size={36} className="stroke-[2.5]" />
                      </div>
                      <div className="space-y-2">
                        <h3 className="text-2xl font-extrabold text-brand-dark">{pageData.formSuccessHeading}</h3>
                        <p className="text-sm text-teal-900 font-light max-w-sm mx-auto leading-relaxed">
                          {pageData.formSuccessMessage}
                        </p>
                      </div>
                      <button
                        onClick={() => {
                          setSubmitted(false);
                          setErrorMessage(null);
                          setFormData({ name: '', email: '', phone: '', service: 'general', message: '', _honey: '' });
                        }}
                        className="text-xs font-bold uppercase tracking-wider text-brand-primary border border-brand-primary px-6 py-3 rounded hover:bg-brand-primary hover:text-white transition-colors duration-150"
                      >
                        Send another message
                      </button>
                    </div>
                  ) : (
                    <form
                      onSubmit={(e) => {
                        void handleSubmit(e);
                      }}
                      className="space-y-6"
                      noValidate={false}
                    >
                      <div className="space-y-2">
                        <h3 className="text-xl font-bold text-brand-dark">{pageData.formHeading}</h3>
                        <p className="text-[13px] font-medium text-[#3d4f4b]">Fields marked with <span className="text-brand-primary font-extrabold">*</span> are required.</p>
                      </div>

                      {/* Honeypot Bot Trap (Invisible to humans) */}
                      <div className="hidden" aria-hidden="true">
                        <label htmlFor="_honey">Do not fill this out if you are human</label>
                        <input
                          type="text"
                          id="_honey"
                          name="_honey"
                          tabIndex={-1}
                          autoComplete="off"
                          value={formData._honey}
                          onChange={handleChange}
                        />
                      </div>

                      {/* Error Alert Message */}
                      {errorMessage && (
                        <div
                          role="alert"
                          aria-live="polite"
                          className="p-4 rounded bg-red-50 border border-red-200 text-red-700 flex items-start gap-3 text-sm"
                        >
                          <AlertCircle size={18} className="shrink-0 mt-0.5 text-red-600" />
                          <div>{errorMessage}</div>
                        </div>
                      )}

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label htmlFor="name" className={LABEL_CLASS}>
                            Full Name<span className="text-brand-primary font-extrabold ml-0.5" aria-hidden="true">*</span>
                          </label>
                          <input
                            type="text"
                            id="name"
                            name="name"
                            required
                            disabled={isSubmitting}
                            value={formData.name}
                            onChange={handleChange}
                            className={FIELD_CLASS}
                            placeholder="e.g. John Doe"
                          />
                        </div>

                        <div className="space-y-2">
                          <label htmlFor="email" className={LABEL_CLASS}>
                            Email Address<span className="text-brand-primary font-extrabold ml-0.5" aria-hidden="true">*</span>
                          </label>
                          <input
                            type="email"
                            id="email"
                            name="email"
                            required
                            disabled={isSubmitting}
                            value={formData.email}
                            onChange={handleChange}
                            className={FIELD_CLASS}
                            placeholder="e.g. john@example.com"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label htmlFor="phone" className={LABEL_CLASS}>
                            Phone Number
                          </label>
                          <PhoneInput
                            id="phone"
                            name="phone"
                            country={phoneCountry}
                            onCountryChange={(c) => {
                              setPhoneCountryIso(c.iso);
                            }}
                            value={formData.phone}
                            onValueChange={(phone) => {
                              setFormData((prev) => ({ ...prev, phone }));
                            }}
                            disabled={isSubmitting}
                            fieldClassName={FIELD_CLASS}
                            describedBy="phone-help"
                          />
                          <p id="phone-help" className="mt-1.5 text-[13px] leading-snug text-[#4b5a58]">
                            Choose your country, then enter your number without the leading 0.
                          </p>
                        </div>

                        <div className="space-y-2">
                          <label htmlFor="service" className={LABEL_CLASS}>
                            Investment Service of Interest
                          </label>
                          <div className="relative">
                          <select
                            id="service"
                            name="service"
                            disabled={isSubmitting}
                            value={formData.service}
                            onChange={handleChange}
                            className={`${FIELD_CLASS} appearance-none pr-11 cursor-pointer`}
                          >
                            <option value="general">General Enquiry</option>
                            <option value="separately-managed-accounts">Separately Managed Accounts</option>
                            <option value="advisory-capital-solutions">Advisory & Capital Solutions</option>
                            <option value="direct-lending-fund">Direct Lending Fund</option>
                            <option value="private-equity">Private Equity</option>
                            <option value="unit-trusts">Unit Trusts</option>
                            <option value="pension-retirement">Pension & Retirement Mandates</option>
                          </select>
                          <ChevronDown className="absolute right-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-brand-primary pointer-events-none" aria-hidden="true" />
                          </div>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label htmlFor="message" className={LABEL_CLASS}>
                          Message<span className="text-brand-primary font-extrabold ml-0.5" aria-hidden="true">*</span>
                        </label>
                        <textarea
                          id="message"
                          name="message"
                          required
                          rows={4}
                          disabled={isSubmitting}
                          value={formData.message}
                          onChange={handleChange}
                          className={`${FIELD_CLASS} !h-auto min-h-[140px] !py-3.5 !leading-normal resize-y`}
                          placeholder="Write your message here..."
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full bg-brand-primary hover:bg-brand-dark disabled:opacity-70 disabled:cursor-not-allowed text-white font-bold text-xs uppercase tracking-wider py-4 rounded transition-all duration-150 shadow focus:outline-none focus:ring-2 focus:ring-brand-primary focus:ring-offset-2 flex items-center justify-center gap-2"
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 size={16} className="animate-spin" />
                            <span>Sending Message...</span>
                          </>
                        ) : (
                          <span>Send Message</span>
                        )}
                      </button>
                    </form>
                  )}

                </div>
              </div>
            )}

          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <FooterCTA 
        isVisible={pageData.footerCtaVisible}
        text={pageData.footerCtaText} 
        boldText={pageData.footerCtaBoldText} 
        buttonConfig={pageData.footerCtaButton} 
      />

    </div>
  );
};

const ContactSkeleton: React.FC = () => (
  <div className="flex flex-col min-h-screen animate-pulse bg-white">
    {/* Hero Banner */}
    <div className="h-48 sm:h-56 bg-gray-200 w-full flex items-center justify-center">
       <div className="h-10 bg-gray-300 rounded w-1/3"></div>
    </div>

    {/* Main Two-Column Contact Section */}
    <div className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-6xl mx-auto">
          
          {/* Left Column: Contact details & Mock Map */}
          <div className="lg:col-span-5 space-y-10">
            <div className="space-y-6">
              <div className="h-8 bg-gray-200 rounded w-3/4"></div>
              <div className="h-4 bg-gray-100 rounded w-5/6"></div>
              <div className="h-4 bg-gray-100 rounded w-4/6"></div>
            </div>

            <div className="space-y-6">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-gray-200 shrink-0"></div>
                  <div className="space-y-2 w-full pt-1">
                    <div className="h-4 bg-gray-200 rounded w-1/3"></div>
                    <div className="h-3 bg-gray-100 rounded w-2/3"></div>
                  </div>
                </div>
              ))}
            </div>

            <div className="w-full h-[220px] rounded-lg bg-gray-100 border border-gray-150"></div>
          </div>

          {/* Right Column: Form */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-gray-150 rounded-lg p-8 sm:p-10 shadow-sm space-y-6">
              <div className="space-y-2">
                <div className="h-6 bg-gray-200 rounded w-1/3"></div>
                <div className="h-3 bg-gray-100 rounded w-1/4"></div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-6">
                <div className="space-y-2">
                  <div className="h-4 bg-gray-200 rounded w-1/3"></div>
                  <div className="h-10 bg-gray-100 rounded w-full"></div>
                </div>
                <div className="space-y-2">
                  <div className="h-4 bg-gray-200 rounded w-1/3"></div>
                  <div className="h-10 bg-gray-100 rounded w-full"></div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <div className="h-4 bg-gray-200 rounded w-1/3"></div>
                  <div className="h-10 bg-gray-100 rounded w-full"></div>
                </div>
                <div className="space-y-2">
                  <div className="h-4 bg-gray-200 rounded w-1/3"></div>
                  <div className="h-10 bg-gray-100 rounded w-full"></div>
                </div>
              </div>

              <div className="space-y-2">
                <div className="h-4 bg-gray-200 rounded w-1/4"></div>
                <div className="h-32 bg-gray-100 rounded w-full"></div>
              </div>

              <div className="h-12 bg-gray-200 rounded w-full"></div>
            </div>
          </div>

        </div>
      </div>
    </div>
  </div>
);
