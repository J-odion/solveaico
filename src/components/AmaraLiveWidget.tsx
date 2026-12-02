import { useState } from 'react';
import imgMicIcon from '../assets/icon-mic.svg';
import imgSpeakerIcon from '../assets/icon-speaker.svg';
import imgKeyboardIcon from '../assets/icon-keyboard.svg';
import imgEndIcon from '../assets/icon-end.svg';
import imgSendIcon from '../assets/icon-send.svg';
import { OrbitGraphic } from './OrbitGraphic';

export function AmaraLiveWidget() {
  const [minimized, setMinimized] = useState(false);
  const [muted, setMuted] = useState(false);
  const [speakerOff, setSpeakerOff] = useState(false);
  const [input, setInput] = useState('');
  const [message, setMessage] = useState(
    'What would you want the rep to do on those calls? Book meetings to talk about your service and terms, or something else? When you build CRMs and train teams, what does that help those businesses achieve?'
  );

  if (minimized) {
    return (
      <button
        type="button"
        onClick={() => setMinimized(false)}
        className="fixed bottom-6 right-6 z-30 flex cursor-pointer items-center gap-3 rounded-full border border-[#dde5ef] bg-white px-4 py-2.5 shadow-[0px_8px_14px_rgba(6,47,101,0.09)] hover:bg-[#f0f4f9]"
      >
        <div className="size-[28px]">
          <OrbitGraphic maskSize="21px 20px" maskPosition="-2px -3px" />
        </div>
        <span className="text-[14px] font-medium text-[#062f65]">Amara · Listening</span>
      </button>
    );
  }

  return (
    <div
      className="fixed bottom-6 right-6 z-30 flex w-[344px] flex-col gap-[12px] rounded-[12px] border border-[#dde5ef] bg-white p-[15px] shadow-[0px_8px_14px_rgba(6,47,101,0.09)] sm:w-[376px]"
      data-node-id="1:2919"
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-[10px]">
          <div className="size-[42px] shrink-0">
            <OrbitGraphic maskSize="31.5px 30.692px" maskPosition="-3.146px -5.125px" />
          </div>
          <div>
            <p className="text-[15px] font-medium leading-[1.3] text-[#062f65]">Amara</p>
            <p className="text-[12px] leading-[1.3] text-[#536477]">
              {muted ? 'Muted' : 'Listening'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-[10px]">
          <button
            type="button"
            onClick={() => setMuted((prev) => !prev)}
            aria-label={muted ? 'Unmute microphone' : 'Mute microphone'}
            className={`flex size-[34px] cursor-pointer items-center justify-center rounded-full ${
              muted ? 'bg-[#062f65]/15' : 'bg-[#f0f4f9]'
            }`}
          >
            <img alt="" className="size-[18px]" src={imgMicIcon} />
          </button>
          <button
            type="button"
            onClick={() => setSpeakerOff((prev) => !prev)}
            aria-label={speakerOff ? 'Unmute speaker' : 'Mute speaker'}
            className={`flex size-[34px] cursor-pointer items-center justify-center rounded-full ${
              speakerOff ? 'bg-[#062f65]/15' : 'bg-[#f0f4f9]'
            }`}
          >
            <img alt="" className="size-[18px]" src={imgSpeakerIcon} />
          </button>
          <button
            type="button"
            onClick={() => document.getElementById('amara-widget-input')?.focus()}
            aria-label="Focus message input"
            className="flex size-[34px] cursor-pointer items-center justify-center rounded-full bg-[#f0f4f9]"
          >
            <img alt="" className="size-[18px]" src={imgKeyboardIcon} />
          </button>
          <button
            type="button"
            onClick={() => setMinimized(true)}
            aria-label="Minimize Amara"
            className="flex size-[34px] cursor-pointer items-center justify-center rounded-full bg-[#fcebed]"
          >
            <img alt="" className="size-[18px]" src={imgEndIcon} />
          </button>
        </div>
      </div>

      <div className="rounded-[12px] bg-[#f0f4f9] p-[12px]">
        <p className="text-[13px] leading-[1.45] text-[#062f65]">{message}</p>
      </div>

      <form
        className="flex h-[34px] items-center gap-2 rounded-[8px] border border-[#dde5ef] bg-white px-[11px]"
        onSubmit={(e) => {
          e.preventDefault();
          if (!input.trim()) return;
          setMessage(`Got it — "${input.trim()}". I'll keep that in mind for your workspace.`);
          setInput('');
        }}
      >
        <input
          id="amara-widget-input"
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type a message…"
          className="flex-1 bg-transparent text-[12px] text-[#062f65] placeholder-[#536477] outline-none"
        />
        <button type="submit" aria-label="Send message" className="cursor-pointer">
          <img alt="" className="size-[18px]" src={imgSendIcon} />
        </button>
      </form>
    </div>
  );
}
