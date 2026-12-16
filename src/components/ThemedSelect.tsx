import { useEffect, useRef, useState } from 'react';

type ThemedSelectProps = {
  value: string;
  options: string[];
  onChange: (value: string) => void;
  ariaLabel?: string;
  className?: string;
  fullWidth?: boolean;
};

export function ThemedSelect({
  value,
  options,
  onChange,
  ariaLabel,
  className = '',
  fullWidth = false,
}: ThemedSelectProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('mousedown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <div
      ref={containerRef}
      className={`relative ${fullWidth ? 'w-full' : 'inline-block'} ${className}`}
    >
      <button
        type="button"
        aria-label={ariaLabel}
        aria-expanded={open}
        aria-haspopup="listbox"
        onClick={() => setOpen((prev) => !prev)}
        className={`themed-select-trigger flex h-[38px] cursor-pointer items-center justify-between gap-3 rounded-[8px] border border-[#dde5ef] bg-white px-3 text-[13px] font-medium text-[#062f65] transition-colors hover:bg-[#f0f4f9] ${
          fullWidth ? 'w-full' : ''
        }`}
      >
        <span className="truncate">{value}</span>
        <svg
          width="12"
          height="12"
          viewBox="0 0 12 12"
          fill="none"
          aria-hidden="true"
          className={`shrink-0 transition-transform ${open ? 'rotate-180' : ''}`}
        >
          <path
            d="M2.5 4.5L6 8L9.5 4.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {open && (
        <div
          role="listbox"
          className="themed-select-menu absolute left-0 top-full z-50 mt-1.5 min-w-[180px] w-full overflow-hidden rounded-[10px] border border-[#dde5ef] bg-white p-1.5 shadow-[0px_10px_24px_rgba(6,47,101,0.12)]"
        >
          {options.map((opt) => {
            const selected = opt === value;
            return (
              <button
                key={opt}
                type="button"
                role="option"
                aria-selected={selected}
                onClick={() => {
                  onChange(opt);
                  setOpen(false);
                }}
                className={`themed-select-option flex w-full cursor-pointer items-center justify-between gap-2 rounded-[6px] px-2.5 py-2 text-left text-[13px] transition-colors ${
                  selected
                    ? 'bg-[#eff6ff] font-semibold text-[#041e42]'
                    : 'text-[#062f65] hover:bg-[#f0f4f9]'
                }`}
              >
                <span className="truncate">{opt}</span>
                {selected && <span className="text-[11px] font-bold">✓</span>}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
