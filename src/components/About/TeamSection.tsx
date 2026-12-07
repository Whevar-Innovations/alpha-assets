import React, { useCallback, useEffect, useId, useRef, useState, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';
import { Plus, X } from 'lucide-react';
import { SanityImage } from '../UI/SanityImage';
import type { TeamMember } from '../../types';

type TeamTab = 'board' | 'leadership';

const TABS: { id: TeamTab; label: string }[] = [
  { id: 'board', label: 'Board' },
  { id: 'leadership', label: 'Leadership' },
];

const DESKTOP_QUERY = '(min-width: 768px)';

/** 4 columns from the `md` breakpoint up, 1 below. Matches the grid classes below. */
function useColumnCount(): number {
  const subscribe = useCallback((onChange: () => void) => {
    const mql = window.matchMedia(DESKTOP_QUERY);
    mql.addEventListener('change', onChange);
    return () => { mql.removeEventListener('change', onChange); };
  }, []);
  const isDesktop = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(DESKTOP_QUERY).matches,
    () => true
  );
  return isDesktop ? 4 : 1;
}

const splitBio = (bio: string): string[] =>
  bio
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

interface BioPanelProps {
  id: string;
  member: TeamMember;
  columns: number;
  columnIndex: number;
  onClose: () => void;
}

const BioPanel: React.FC<BioPanelProps> = ({ id, member, columns, columnIndex, onClose }) => {
  const panelRef = useRef<HTMLDivElement>(null);

  // Bring the profile into view and move focus to it when it opens or the selected person changes.
  useEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;
    panel.focus({ preventScroll: true });
    panel.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'nearest' });
  }, [member._id]);

  const gap = columns === 4 ? 20 : 12;
  const cardWidth = `((100% - ${String((columns - 1) * gap)}px) / ${String(columns)})`;
  const caretLeft = `calc(${String(columnIndex)} * (${cardWidth} + ${String(gap)}px) + ${cardWidth} / 2)`;

  return (
    <div
      ref={panelRef}
      id={id}
      role="region"
      aria-label={`${member.name} profile`}
      tabIndex={-1}
      className="col-span-full relative focus:outline-none animate-fade-in"
    >
      <span
        aria-hidden="true"
        className="absolute top-0.5 w-6 h-6 bg-white rounded"
        style={{ left: caretLeft, transform: 'translateX(-50%) rotate(45deg)' }}
      />
      <div className="relative grid grid-cols-1 md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] gap-5 md:gap-10 mt-3.5 bg-white rounded-[1.25rem] shadow-[0_12px_32px_rgba(0,46,46,0.10)] px-6 pt-8 pb-7 md:py-11 md:pl-11 md:pr-[72px]">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close profile"
          className="absolute top-[26px] right-3 md:top-[30px] md:right-[22px] z-[2] w-10 h-10 rounded-full flex items-center justify-center text-brand-primary hover:bg-brand-cardBg transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
        >
          <X size={20} aria-hidden="true" />
        </button>

        <div className="border-b md:border-b-0 md:border-r border-gray-200 pb-[18px] pr-12 md:pb-0 md:pr-8">
          <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-brand-primary mb-2.5">{member.name}</p>
          <p className="text-[15px] font-bold leading-[1.4] tracking-[0.02em] uppercase text-brand-dark whitespace-pre-line">
            {member.role}
          </p>
        </div>

        <div className="flex flex-col gap-4 text-[15px] leading-[1.7] text-[#4b5563] font-light">
          {splitBio(member.bio ?? "").map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>
      </div>
    </div>
  );
};

interface BioSheetProps {
  id: string;
  member: TeamMember;
  onClose: () => void;
}

/** Phone layout: bottom-sheet drawer with a dimmed backdrop; the page behind stops scrolling. */
const BioSheet: React.FC<BioSheetProps> = ({ id, member, onClose }) => {
  const sheetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    sheetRef.current?.focus({ preventScroll: true });
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, []);

  return createPortal(
    <>
      <div className="fixed inset-0 z-50 bg-black/40 animate-fade-in" onClick={onClose} aria-hidden="true" />
      <div
        ref={sheetRef}
        id={id}
        role="dialog"
        aria-modal="true"
        aria-label={`${member.name} profile`}
        tabIndex={-1}
        className="fixed bottom-0 left-0 right-0 z-50 animate-slide-up focus:outline-none"
      >
        <div className="bg-white rounded-t-3xl shadow-2xl flex flex-col" style={{ maxHeight: '75dvh' }}>
          <div className="flex justify-center pt-3 pb-1 shrink-0">
            <div className="w-10 h-1 rounded-full bg-gray-200" aria-hidden="true" />
          </div>
          <div className="flex items-start justify-between px-6 pt-3 pb-4 border-b border-gray-100 shrink-0">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-brand-primary mb-1">{member.name}</p>
              <h3 className="text-[13px] font-extrabold text-brand-dark uppercase leading-snug tracking-wide whitespace-pre-line">
                {member.role}
              </h3>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close profile"
              className="text-[#758E87] hover:text-brand-dark p-1.5 hover:bg-gray-100 rounded-full transition-all duration-150 shrink-0 ml-4 mt-0.5"
            >
              <X size={18} aria-hidden="true" />
            </button>
          </div>
          <div className="overflow-y-auto px-6 py-5 space-y-4">
            {splitBio(member.bio ?? '').map((paragraph, i) => (
              <p key={i} className="text-[13px] leading-relaxed text-[#4a7060] font-light">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </div>
    </>,
    document.body
  );
};

interface MemberCardProps {
  member: TeamMember;
  isOpen: boolean;
  panelId: string;
  onToggle: (member: TeamMember, trigger: HTMLButtonElement) => void;
}

const MemberCard: React.FC<MemberCardProps> = ({ member, isOpen, panelId, onToggle }) => {
  const hasBio = Boolean(member.bio?.trim());

  const inner = (
    <>
      <span className="flex-1 min-h-0 bg-gray-200 w-full relative block overflow-hidden">
        <SanityImage
          image={member.photo}
          sizes="(min-width: 768px) 25vw, 100vw"
          alt={member.name}
          className="w-full h-full object-cover object-top transition-transform duration-[400ms] group-hover:scale-[1.03]"
        />
      </span>
      <span className="p-3 md:p-4 flex flex-col gap-1 min-h-[84px] md:min-h-[76px] shrink-0 pr-12 md:pr-14">
        <span className="text-white font-bold text-[13px] md:text-[14px] leading-tight">{member.name}</span>
        <span className="text-[#9DD4C8] text-[11px] md:text-[12px] leading-[1.35]">{member.role}</span>
      </span>
    </>
  );

  const base =
    'relative flex flex-col aspect-[9/13] rounded-2xl overflow-hidden bg-brand-primary text-left group outline outline-[3px] outline-offset-[3px] transition-all duration-200';

  if (!hasBio) {
    // Profiles without a bio are shown as plain cards (nothing to open).
    return <div className={`${base} outline-transparent`}>{inner}</div>;
  }

  return (
    <button
      type="button"
      aria-expanded={isOpen}
      aria-controls={panelId}
      onClick={(e) => { onToggle(member, e.currentTarget); }}
      className={`${base} cursor-pointer hover:shadow-[0_10px_24px_rgba(0,46,46,0.18)] focus-visible:outline-brand-dark ${
        isOpen ? 'outline-brand-primary' : 'outline-transparent'
      }`}
    >
      {inner}
      <span
        aria-hidden="true"
        className={`absolute right-2.5 bottom-3 md:right-3.5 md:bottom-[18px] w-[26px] h-[26px] md:w-[30px] md:h-[30px] rounded-full flex items-center justify-center transition-all duration-300 ${
          isOpen ? 'rotate-45 bg-white text-brand-dark' : 'bg-brand-green text-brand-dark'
        }`}
      >
        <Plus size={16} />
      </span>
    </button>
  );
};

export interface TeamSectionProps {
  subtitle?: string;
  heading?: string;
  members: TeamMember[];
}

export const TeamSection: React.FC<TeamSectionProps> = ({ subtitle, heading, members }) => {
  const baseId = useId();
  const panelId = `${baseId}-bio-panel`;
  const columns = useColumnCount();
  const isDesktop = columns === 4;
  const [activeTab, setActiveTab] = useState<TeamTab>('board');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const visibleMembers = members.filter((m) => m.category === activeTab);
  const selectedIndex = visibleMembers.findIndex((m) => m._id === selectedId);
  const selectedMember = selectedIndex >= 0 ? visibleMembers[selectedIndex] : null;

  const closePanel = useCallback(() => {
    setSelectedId(null);
    triggerRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!selectedId) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closePanel();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => { document.removeEventListener('keydown', onKeyDown); };
  }, [selectedId, closePanel]);

  const handleToggle = (member: TeamMember, trigger: HTMLButtonElement) => {
    if (selectedId === member._id) {
      closePanel();
      return;
    }
    triggerRef.current = trigger;
    setSelectedId(member._id);
  };

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const next = TABS[(index + (e.key === 'ArrowRight' ? 1 : TABS.length - 1)) % TABS.length];
    setActiveTab(next.id);
    setSelectedId(null);
    document.getElementById(`${baseId}-tab-${next.id}`)?.focus();
  };

  // The panel goes right after the last card of the selected card's row.
  const panelAfterIndex =
    selectedIndex >= 0
      ? Math.min(visibleMembers.length - 1, (Math.floor(selectedIndex / columns) + 1) * columns - 1)
      : -1;

  return (
    <section id="our-team" className="py-20 bg-brand-faqBg scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <span className="text-xs font-semibold uppercase tracking-widest text-brand-gray">{subtitle}</span>
          <h2 className="text-4xl sm:text-5xl font-medium text-brand-primary leading-tight whitespace-pre-line">
            {heading}
          </h2>
        </div>

        <div className="flex justify-center mb-10">
          <div className="flex border-b border-gray-200" role="tablist" aria-label="Team groups">
            {TABS.map((tab, index) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  id={`${baseId}-tab-${tab.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`${baseId}-group-${tab.id}`}
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => {
                    setActiveTab(tab.id);
                    setSelectedId(null);
                  }}
                  onKeyDown={(e) => { handleTabKeyDown(e, index); }}
                  className={`py-3 px-8 text-xs uppercase tracking-wider font-semibold transition-all duration-150 border-b-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary ${
                    isActive
                      ? 'border-brand-dark text-brand-dark'
                      : 'border-transparent text-[#758E87] hover:text-brand-dark'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="max-w-5xl mx-auto">
          <div
            id={`${baseId}-group-${activeTab}`}
            role="tabpanel"
            aria-labelledby={`${baseId}-tab-${activeTab}`}
            className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-5"
          >
            {visibleMembers.map((member, index) => (
              <React.Fragment key={member._id}>
                <MemberCard
                  member={member}
                  isOpen={member._id === selectedId}
                  panelId={panelId}
                  onToggle={handleToggle}
                />
                {selectedMember && isDesktop && index === panelAfterIndex && (
                  <BioPanel
                    id={panelId}
                    member={selectedMember}
                    columns={columns}
                    columnIndex={selectedIndex % columns}
                    onClose={closePanel}
                  />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>

      {selectedMember && !isDesktop && <BioSheet id={panelId} member={selectedMember} onClose={closePanel} />}
    </section>
  );
};
