import React, { useEffect, useId, useMemo, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import {
  OTHER_COUNTRIES,
  PRIORITY_COUNTRIES,
  type Country,
} from '../../data/countries';

export interface PhoneInputProps {
  id: string;
  name: string;
  country: Country;
  onCountryChange: (country: Country) => void;
  value: string;
  onValueChange: (value: string) => void;
  disabled?: boolean;
  fieldClassName: string;
  describedBy?: string;
}

const FLAG_SPRITE = `${import.meta.env.BASE_URL}flags.svg`;

const Flag: React.FC<{ iso: string }> = ({ iso }) => (
  <svg
    className="w-[22px] h-[22px] shrink-0 rounded-full shadow-[0_0_0_1px_rgba(0,46,46,0.15)]"
    viewBox="0 0 512 512"
    aria-hidden="true"
  >
    <use href={`${FLAG_SPRITE}#f-${iso}`} />
  </svg>
);

export const PhoneInput: React.FC<PhoneInputProps> = ({
  id,
  name,
  country,
  onCountryChange,
  value,
  onValueChange,
  disabled = false,
  fieldClassName,
  describedBy,
}) => {
  const uid = useId();
  const listId = `${uid}-list`;
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  const { priority, others } = useMemo(() => {
    const q = query.trim().toLowerCase().replace(/^\+/, '');
    const matches = (c: Country): boolean =>
      q === '' || c.name.toLowerCase().includes(q) || c.dial.startsWith(q) || c.iso.toLowerCase() === q;
    return {
      priority: PRIORITY_COUNTRIES.filter(matches),
      others: OTHER_COUNTRIES.filter(matches),
    };
  }, [query]);
  const flat = useMemo(() => [...priority, ...others], [priority, others]);

  const close = (returnFocus: boolean): void => {
    setOpen(false);
    setQuery('');
    if (returnFocus) {
      buttonRef.current?.focus();
    }
  };

  const select = (c: Country): void => {
    onCountryChange(c);
    close(true);
  };

  useEffect(() => {
    if (!open) {
      return undefined;
    }
    searchRef.current?.focus();
    const onPointerDown = (e: PointerEvent): void => {
      if (rootRef.current && e.target instanceof Node && !rootRef.current.contains(e.target)) {
        setOpen(false);
        setQuery('');
      }
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [open]);

  useEffect(() => {
    if (open) {
      document.getElementById(`${uid}-opt-${String(activeIndex)}`)?.scrollIntoView({ block: 'nearest' });
    }
  }, [open, activeIndex, uid]);

  const onSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>): void => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((i) => Math.min(flat.length - 1, i + 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((i) => Math.max(0, i - 1));
    } else if (e.key === 'Home') {
      e.preventDefault();
      setActiveIndex(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      setActiveIndex(Math.max(0, flat.length - 1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const c = flat.at(activeIndex);
      if (c) {
        select(c);
      }
    } else if (e.key === 'Escape') {
      e.preventDefault();
      close(true);
    } else if (e.key === 'Tab') {
      close(false);
    }
  };

  const renderOption = (c: Country, index: number): React.ReactNode => {
    const selected = c.iso === country.iso;
    const active = index === activeIndex;
    return (
      <li
        key={c.iso}
        id={`${uid}-opt-${String(index)}`}
        role="option"
        aria-selected={selected}
        onClick={() => {
          select(c);
        }}
        onMouseMove={() => {
          setActiveIndex(index);
        }}
        className={`flex items-center gap-3 px-2.5 py-[9px] rounded-lg cursor-pointer text-[15px] text-[#002e2e] ${
          active ? 'bg-brand-faqBg' : ''
        } ${selected ? 'font-medium shadow-[inset_3px_0_0_#005b5c]' : ''}`}
      >
        <Flag iso={c.iso} />
        <span className="flex-1 min-w-0">{c.name}</span>
        <span className="text-[#4b5a58] tabular-nums">+{c.dial}</span>
      </li>
    );
  };

  return (
    <div ref={rootRef} className="relative flex gap-2">
      <button
        ref={buttonRef}
        type="button"
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-label={`Country code, ${country.name} +${country.dial}`}
        onClick={() => {
          if (!open) {
            setActiveIndex(Math.max(0, [...PRIORITY_COUNTRIES, ...OTHER_COUNTRIES].findIndex((c) => c.iso === country.iso)));
          }
          setOpen((o) => !o);
        }}
        className={`${fieldClassName} !w-auto flex-none flex items-center gap-1.5 !pl-3 !pr-2.5 cursor-pointer text-left disabled:opacity-60 disabled:cursor-not-allowed`}
      >
        <span className="flex items-center gap-2 text-base text-[#002e2e] whitespace-nowrap">
          <Flag iso={country.iso} />
          <span>+{country.dial}</span>
        </span>
        <ChevronDown className="w-[18px] h-[18px] text-brand-primary shrink-0" aria-hidden="true" />
      </button>

      <input
        id={id}
        name={name}
        type="tel"
        inputMode="tel"
        autoComplete="tel-national"
        disabled={disabled}
        value={value}
        onChange={(e) => {
          onValueChange(e.target.value);
        }}
        placeholder="700 000 000"
        aria-describedby={describedBy}
        className={`${fieldClassName} flex-1 min-w-0`}
      />
      <input type="hidden" name="phone_country" value={`+${country.dial}`} />

      {open && (
        <div className="absolute z-30 top-[calc(100%+6px)] left-0 w-[min(340px,calc(100vw-48px))] bg-white border-[1.5px] border-[#5f7f79] rounded-xl shadow-[0_16px_40px_rgba(0,46,46,0.22)] overflow-hidden">
          <input
            ref={searchRef}
            type="text"
            role="combobox"
            aria-expanded="true"
            aria-controls={listId}
            aria-activedescendant={flat.length > 0 ? `${uid}-opt-${String(activeIndex)}` : undefined}
            aria-label="Search country or code"
            autoComplete="off"
            placeholder="Search country or code"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            onKeyDown={onSearchKeyDown}
            className="block w-full h-[46px] px-3.5 border-0 border-b border-[#dbe7e5] text-base text-[#002e2e] bg-white placeholder:text-[#66706e] focus:outline-none focus:shadow-[inset_0_0_0_3px_rgba(176,222,150,0.75)]"
          />
          <ul
            id={listId}
            role="listbox"
            aria-label="Countries"
            className="list-none m-0 p-1.5 max-h-[264px] overflow-y-auto"
          >
            {priority.map((c, i) => renderOption(c, i))}
            {priority.length > 0 && others.length > 0 && (
              <li role="presentation" className="h-px my-1.5 mx-1 bg-[#dbe7e5]" />
            )}
            {others.map((c, i) => renderOption(c, priority.length + i))}
          </ul>
          {flat.length === 0 && (
            <p className="m-0 p-4 text-sm text-[#4b5a58]" role="status">
              No country found
            </p>
          )}
        </div>
      )}
    </div>
  );
};
