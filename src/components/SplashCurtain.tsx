import React, { useEffect, useState } from 'react';

interface SplashCurtainProps {
  visible: boolean;
  onFinish: () => void;
}

export const SplashCurtain: React.FC<SplashCurtainProps> = ({ visible, onFinish }) => {
  const [lifting, setLifting] = useState(false);

  useEffect(() => {
    if (!visible) {
      setLifting(false);
      return;
    }

    const liftTimer = window.setTimeout(() => {
      setLifting(true);
    }, 1250);

    const doneTimer = window.setTimeout(() => {
      onFinish();
    }, 2000);

    return () => {
      window.clearTimeout(liftTimer);
      window.clearTimeout(doneTimer);
    };
  }, [visible, onFinish]);

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="ยินดีต้อนรับสู่ ช่อแฮ Connect"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#181614] px-6 text-[#FAF8F4] ${
        lifting ? 'animate-curtain-lift pointer-events-none' : ''
      }`}
    >
      <div className="max-w-lg w-full text-center">
        {/* Subtle Lanna Chedi SVG Line Crest */}
        <div className="mx-auto mb-6 flex justify-center animate-splash-fade">
          <svg
            width="56"
            height="64"
            viewBox="0 0 56 64"
            fill="none"
            aria-hidden="true"
            className="text-[#D4A024]"
          >
            <path
              d="M28 4L30.5 14H25.5L28 4Z"
              stroke="currentColor"
              strokeWidth="1.4"
            />
            <path
              d="M22 14H34L36 22H20L22 14Z"
              stroke="currentColor"
              strokeWidth="1.4"
            />
            <path
              d="M17 22H39L42 33H14L17 22Z"
              stroke="currentColor"
              strokeWidth="1.4"
            />
            <path
              d="M12 33H44L47 46H9L12 33Z"
              stroke="currentColor"
              strokeWidth="1.4"
            />
            <path
              d="M6 46H50V56H6V46Z"
              stroke="currentColor"
              strokeWidth="1.4"
            />
          </svg>
        </div>

        <p className="text-xs tracking-[0.22em] text-[#D4A024] mb-3 animate-splash-fade">
          ตำบลช่อแฮ · จังหวัดแพร่
        </p>

        <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight text-[#FAF8F4] animate-splash-fade">
          ช่อแฮ Connect
        </h1>

        <div className="mx-auto my-5 h-px w-36 bg-[#D4A024]/80 animate-splash-line" />

        <p className="text-sm sm:text-base font-light text-[#D6CFC4] animate-splash-fade">
          มนต์เสน่ห์พระธาตุทองคำ รสชาติเมืองแป้ และเส้นทาง 1 วันเต็ม
        </p>

        <button
          type="button"
          onClick={() => {
            setLifting(true);
            window.setTimeout(onFinish, 450);
          }}
          className="mt-8 inline-flex items-center justify-center border border-[#FAF8F4]/25 px-5 py-2 text-xs font-medium text-[#FAF8F4]/85 transition-colors hover:border-[#D4A024] hover:text-[#D4A024] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4A024]"
        >
          เข้าสู่เว็บไซต์
        </button>
      </div>
    </div>
  );
};
