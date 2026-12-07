import React from 'react';
import { FileText } from 'lucide-react';
import { toDownloadUrl } from '../../utils/download';

export interface FactSheetCardProps {
  fileName: string;
  url: string;
  label?: string;
}

/** Fact sheet card with working View (new tab) and Download actions. */
export const FactSheetCard: React.FC<FactSheetCardProps> = ({ fileName, url, label = 'Fact sheet' }) => (
  <div className="bg-brand-faqBg border border-brand-primary rounded-[1.5rem] px-7 py-6">
    <p className="text-[12px] font-bold uppercase tracking-[0.12em] text-brand-primary mb-3">{label}</p>
    <div className="flex items-start gap-3 min-w-0">
      <span className="shrink-0 w-10 h-10 rounded-[10px] bg-white text-brand-primary flex items-center justify-center">
        <FileText size={22} aria-hidden="true" />
      </span>
      <span className="min-w-0 flex-1 text-sm font-bold leading-snug text-gray-800 [overflow-wrap:anywhere] pt-0.5">{fileName}</span>
    </div>
    <div className="flex gap-2.5 mt-4">
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`View ${fileName} (opens in a new tab)`}
        className="flex-1 text-center rounded-full px-3.5 py-2.5 text-[13px] font-bold bg-brand-primary text-white transition-colors duration-150 hover:bg-brand-dark"
      >
        View
      </a>
      <a
        href={toDownloadUrl(url, fileName)}
        download={fileName}
        aria-label={`Download ${fileName}`}
        className="flex-1 text-center rounded-full px-3.5 py-2.5 text-[13px] font-bold bg-white text-brand-primary border border-brand-primary transition-colors duration-150 hover:bg-brand-cardBg"
      >
        Download
      </a>
    </div>
  </div>
);
