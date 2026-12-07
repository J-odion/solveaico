import type { ButtonHTMLAttributes } from 'react';

type ButtonVariant = 'navy' | 'forest' | 'outline';

type ActionButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  label: string;
  arrow?: '↗' | '→';
  variant?: ButtonVariant;
};

const VARIANT_CLASSES: Record<ButtonVariant, { button: string; arrow: string }> = {
  navy: {
    button:
      'bg-gradient-to-r from-[#041e42] via-[#0a3673] to-[#1d4ed8] text-white shadow-[0_8px_20px_-6px_rgba(29,78,216,0.45)] hover:shadow-[0_12px_24px_-6px_rgba(29,78,216,0.55)] hover:brightness-110 active:scale-[0.99]',
    arrow: 'text-[#93c5fd]',
  },
  forest: {
    button:
      'bg-gradient-to-r from-[#0f2942] to-[#2563eb] text-white shadow-[0_8px_20px_-6px_rgba(37,99,235,0.4)] hover:brightness-110 active:scale-[0.99]',
    arrow: 'text-[#bfdbfe]',
  },
  outline: {
    button:
      'bg-white/95 border border-[#cfdbe9] text-[#041e42] shadow-[0_2px_6px_rgba(4,30,66,0.04)] hover:border-[#2563eb]/40 hover:bg-[#f4f7fb]',
    arrow: 'text-[#2563eb]',
  },
};

export function ActionButton({
  label,
  arrow = '↗',
  variant = 'navy',
  className = '',
  type = 'button',
  ...props
}: ActionButtonProps) {
  const styles = VARIANT_CLASSES[variant];

  return (
    <button
      type={type}
      className={`font-display inline-flex cursor-pointer items-center gap-[12px] rounded-[10px] px-[22px] py-[14px] text-left leading-none whitespace-nowrap transition-all duration-200 ${styles.button} ${className}`}
      {...props}
    >
      <span className="text-[14px] font-semibold tracking-[-0.01em]">{label}</span>
      <span className={`text-[15px] font-normal ${styles.arrow}`} aria-hidden="true">
        {arrow}
      </span>
    </button>
  );
}
