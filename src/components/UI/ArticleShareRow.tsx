import React, { useState } from 'react';
import { Mail, Link2, Check } from 'lucide-react';
import {
  getLinkedInShareUrl,
  getWhatsAppShareUrl,
  getXShareUrl,
  getFacebookShareUrl,
  getEmailShareUrl,
  copyToClipboard,
} from '../../utils/socialShare';

export interface ArticleShareRowProps {
  url: string;
  title: string;
  excerpt?: string;
}

interface BrandShareButton {
  label: string;
  hover: string;
  path: string;
  shareUrl: string;
}

const BUTTON_CLASS =
  'group relative w-11 h-11 rounded-full bg-white text-brand-primary shadow-[0_1px_3px_rgba(0,0,0,0.08)] flex items-center justify-center transition-colors duration-200 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary';

export const ArticleShareRow: React.FC<ArticleShareRowProps> = ({ url, title, excerpt }) => {
  const [copied, setCopied] = useState(false);

  const buttons: BrandShareButton[] = [
    {
      label: 'LinkedIn',
      hover: 'hover:bg-[#0077b5]',
      path: 'M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z',
      shareUrl: getLinkedInShareUrl(url, title),
    },
    {
      label: 'WhatsApp',
      hover: 'hover:bg-[#25D366]',
      path: 'M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z',
      shareUrl: getWhatsAppShareUrl(url, title),
    },
    {
      label: 'X',
      hover: 'hover:bg-black',
      path: 'M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z',
      shareUrl: getXShareUrl(url, title),
    },
    {
      label: 'Facebook',
      hover: 'hover:bg-[#1877F2]',
      path: 'M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z',
      shareUrl: getFacebookShareUrl(url),
    },
  ];

  const handleCopy = async (): Promise<void> => {
    if (await copyToClipboard(url)) {
      setCopied(true);
      setTimeout(() => {
        setCopied(false);
      }, 2500);
    }
  };

  return (
    <div className="hidden md:flex flex-wrap items-center justify-between gap-x-6 gap-y-4 bg-brand-cardBg rounded-[1.25rem] px-7 py-[22px] print:hidden">
      <p className="text-lg font-medium text-brand-primary">Found this useful? Share this article</p>
      <div className="flex flex-wrap items-center gap-2.5">
        {buttons.map((b) => (
          <button
            key={b.label}
            type="button"
            onClick={() => {
              window.open(b.shareUrl, '_blank', 'noopener,noreferrer,width=600,height=500');
            }}
            className={`${BUTTON_CLASS} ${b.hover}`}
            aria-label={`Share on ${b.label}`}
            title={`Share on ${b.label}`}
          >
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
              <path d={b.path} />
            </svg>
          </button>
        ))}
        <a
          href={getEmailShareUrl(url, title, excerpt)}
          className={`${BUTTON_CLASS} hover:bg-brand-primary`}
          aria-label="Share via Email"
          title="Share via Email"
        >
          <Mail className="w-4 h-4" aria-hidden="true" />
        </a>
        <button
          type="button"
          onClick={() => {
            void handleCopy();
          }}
          className={`${BUTTON_CLASS} hover:bg-brand-dark`}
          aria-label="Copy link to article"
          title="Copy link"
        >
          {copied ? (
            <Check className="w-4 h-4" aria-hidden="true" />
          ) : (
            <Link2 className="w-4 h-4" aria-hidden="true" />
          )}
        </button>
        <span className="sr-only" role="status">
          {copied ? 'Link copied' : ''}
        </span>
      </div>
    </div>
  );
};
