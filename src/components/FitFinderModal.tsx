import { useState } from 'react';
import { ActionButton } from './ActionButton';

export type ModalMode = 'fit' | 'signup' | 'signin' | null;

type FitFinderModalProps = {
  mode: ModalMode;
  onClose: () => void;
};

const SIZES = ['Solo business', 'Small team (2–10)', 'Growing team (10+)'] as const;
const SERVICES = ['Customer conversations', 'Follow-ups & scheduling', 'Both conversations & follow-up'] as const;

export function FitFinderModal({ mode, onClose }: FitFinderModalProps) {
  const [size, setSize] = useState<string>(SIZES[0]);
  const [service, setService] = useState<string>(SERVICES[2]);
  const [showRecommendation, setShowRecommendation] = useState(false);
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!mode) return null;

  const isAuth = mode === 'signin' || mode === 'signup';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#062f65]/40 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[520px] rounded-[20px] bg-white p-7 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <p className="text-[12px] font-bold tracking-wide text-[#062f65]">
              {mode === 'signin'
                ? 'WELCOME BACK'
                : mode === 'signup'
                  ? 'GET STARTED'
                  : 'FIND YOUR STARTING PLAN'}
            </p>
            <h2 className="mt-1 text-[28px] font-medium leading-[1.15] text-[#062f65]">
              {mode === 'signin'
                ? 'Sign in to Solve AI'
                : mode === 'signup'
                  ? 'Create your account'
                  : 'Two quick questions.'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="cursor-pointer rounded-full px-2.5 py-1 text-[18px] text-[#536477] hover:bg-[#f0f4f9] hover:text-[#062f65]"
          >
            ✕
          </button>
        </div>

        {isAuth ? (
          submitted ? (
            <div className="rounded-[12px] bg-[#f0f4f9] p-5 text-[#062f65]">
              <p className="text-[16px] font-medium">Check your inbox</p>
              <p className="mt-1 text-[14px] text-[#536477]">
                We sent a sign-in link to <span className="font-medium text-[#062f65]">{email}</span>.
              </p>
            </div>
          ) : (
            <form
              className="flex flex-col gap-4"
              onSubmit={(e) => {
                e.preventDefault();
                if (email.trim()) setSubmitted(true);
              }}
            >
              <label className="flex flex-col gap-1.5 text-[14px] font-medium text-[#062f65]">
                Work email
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@yourbusiness.com"
                  className="rounded-[8px] border border-[#dde5ef] px-3.5 py-2.5 text-[15px] font-normal outline-none focus:border-[#062f65]"
                />
              </label>
              <ActionButton
                type="submit"
                label={mode === 'signin' ? 'Continue' : 'Create account'}
                arrow="↗"
                variant="navy"
                className="w-fit"
              />
            </form>
          )
        ) : showRecommendation ? (
          <div className="flex flex-col gap-4">
            <div className="rounded-[14px] bg-[#f0f4f9] p-5">
              <p className="text-[12px] font-bold text-[#062f65]">SUGGESTED STARTING FIT</p>
              <p className="mt-1 text-[22px] font-medium text-[#062f65]">
                {size === SIZES[0] ? 'Amara Starter' : size === SIZES[1] ? 'Amara Growth' : 'Amara Team'}
              </p>
              <p className="mt-2 text-[15px] leading-[1.45] text-[#536477]">
                Tailored for <span className="font-medium text-[#062f65]">{size.toLowerCase()}</span> focused on{' '}
                <span className="font-medium text-[#062f65]">{service.toLowerCase()}</span>.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <ActionButton label="Continue with this fit" arrow="↗" variant="navy" onClick={onClose} />
              <ActionButton
                label="Adjust answers"
                arrow="→"
                variant="outline"
                onClick={() => setShowRecommendation(false)}
              />
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-5">
            <div>
              <p className="mb-2 text-[14px] font-medium text-[#062f65]">01 Your business size</p>
              <div className="flex flex-wrap gap-2">
                {SIZES.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setSize(item)}
                    className={`cursor-pointer rounded-[8px] border px-3.5 py-2 text-[13px] font-medium transition-colors ${
                      size === item
                        ? 'border-[#062f65] bg-[#062f65] text-white'
                        : 'border-[#dde5ef] bg-white text-[#062f65] hover:bg-[#f0f4f9]'
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-2 text-[14px] font-medium text-[#062f65]">02 The services you need</p>
              <div className="flex flex-wrap gap-2">
                {SERVICES.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setService(item)}
                    className={`cursor-pointer rounded-[8px] border px-3.5 py-2 text-[13px] font-medium transition-colors ${
                      service === item
                        ? 'border-[#062f65] bg-[#062f65] text-white'
                        : 'border-[#dde5ef] bg-white text-[#062f65] hover:bg-[#f0f4f9]'
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-1">
              <ActionButton
                label="See my recommendation"
                arrow="↗"
                variant="forest"
                onClick={() => setShowRecommendation(true)}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
