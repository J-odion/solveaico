import type { ButtonHTMLAttributes } from 'react';

type ButtonVariant = 'navy' | 'forest' | 'outline';

type ActionButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  label: string;
  arrow?: '↗' | '→';
  variant?: ButtonVariant;
};

const VARIANT_CLASSES: Record<ButtonVariant, { button: string; arrow: string }> = {
  navy: {
    button: 'bg-[#062f65] text-white hover:bg-[#083a7d]',
    arrow: 'text-[#f9b300]',
  },
  forest: {
    button: 'bg-[#182c2b] text-white hover:bg-[#213b3a]',
    arrow: 'text-[#cde85a]',
  },
  outline: {
    button: 'bg-white border border-[#dde5ef] text-[#062f65] hover:bg-[#f7f9fc]',
    arrow: 'text-[#062f65]',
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
      className={`font-inter inline-flex cursor-pointer items-center gap-[14px] rounded-[8px] px-[22px] py-[15px] text-left leading-none whitespace-nowrap transition-colors ${styles.button} ${className}`}
      {...props}
    >
      <span className="text-[14px] font-medium">{label}</span>
      <span className={`text-[16px] font-normal ${styles.arrow}`} aria-hidden="true">
        {arrow}
      </span>
    </button>
  );
}
