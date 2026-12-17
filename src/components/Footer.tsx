import React from 'react';
import { PageRoute } from './Header';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
  onReplaySplash: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onReplaySplash }) => {
  return (
    <footer className="border-t border-[#E4DED3] bg-[#F2EEE6] text-[#5C5750]">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 lg:px-8 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-base font-semibold text-[#1A1816]">ช่อแฮ Connect</p>
          <p className="mt-1 text-xs">
            คู่มือแนะนำที่เที่ยว ที่กิน และแผนเที่ยว 1 วัน ตำบลช่อแฮ อำเภอเมืองแพร่ จังหวัดแพร่
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-[#1A1816]">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="cursor-pointer hover:text-[#A16207]"
          >
            หน้าแรก
          </button>
          <button
            type="button"
            onClick={() => onNavigate('places')}
            className="cursor-pointer hover:text-[#A16207]"
          >
            สถานที่
          </button>
          <button
            type="button"
            onClick={() => onNavigate('detail')}
            className="cursor-pointer hover:text-[#A16207]"
          >
            รายละเอียดสถานที่
          </button>
          <button
            type="button"
            onClick={() => onNavigate('itinerary')}
            className="cursor-pointer hover:text-[#A16207]"
          >
            แผนเที่ยว 1 วัน
          </button>
          <button
            type="button"
            onClick={onReplaySplash}
            className="cursor-pointer text-[#5C5750] underline underline-offset-4 hover:text-[#A16207]"
          >
            เล่นอนิเมชั่นเปิดเว็บอีกครั้ง
          </button>
        </div>
      </div>
    </footer>
  );
};
