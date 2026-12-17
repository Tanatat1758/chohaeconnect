import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

export type PageRoute = 'home' | 'places' | 'detail' | 'itinerary';

interface HeaderProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
  planCount: number;
  savedCount: number;
  onOpenSavedPlaces: () => void;
  scrollProgress: number;
}

export const Header: React.FC<HeaderProps> = ({
  currentPage,
  onNavigate,
  planCount,
  savedCount,
  onOpenSavedPlaces,
  scrollProgress,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems: { id: PageRoute; label: string; action?: () => void }[] = [
    { id: 'home', label: 'หน้าแรก' },
    { id: 'places', label: 'สถานที่' },
    { id: 'detail', label: 'รายละเอียดเด่น' },
    {
      id: 'places',
      label: savedCount > 0 ? `ที่บันทึกไว้ (${savedCount})` : 'ที่บันทึกไว้',
      action: onOpenSavedPlaces,
    },
  ];

  const handleNavClick = (item: (typeof navItems)[number]) => {
    setMobileOpen(false);
    if (item.action) {
      item.action();
    } else {
      onNavigate(item.id);
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E4DED3] bg-[#FAF8F4]/95 backdrop-blur-sm">
      {/* Thin Scroll Reading Progress Indicator */}
      <div
        aria-hidden="true"
        className="h-[2px] w-full origin-left bg-[#A16207] transition-transform duration-150 ease-out"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />

      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => {
            setMobileOpen(false);
            onNavigate('home');
          }}
          className="text-lg sm:text-xl font-semibold tracking-tight text-[#1A1816] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A16207]"
        >
          ช่อแฮ Connect
        </button>

        {/* Zone 2: 4 Clean Single-Line Nav Links */}
        <nav
          aria-label="เมนูหลัก"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#5C5750]"
        >
          {navItems.map((item, idx) => {
            const isActive =
              idx < 3 &&
              currentPage === item.id;
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNavClick(item)}
                className={`relative py-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 hover:text-[#1A1816] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A16207] ${
                  isActive ? 'text-[#1A1816]' : ''
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[2px] h-[1.5px] bg-[#A16207]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary CTA + Mobile Drawer Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onNavigate('itinerary');
            }}
            className={`px-4 py-2 text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer rounded-md transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A16207] ${
              currentPage === 'itinerary'
                ? 'bg-[#A16207] text-[#FAF8F4]'
                : 'bg-[#1A1816] text-[#FAF8F4] hover:bg-[#322E2A]'
            }`}
          >
            แผนเที่ยว 1 วัน ({planCount})
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'ปิดเมนู' : 'เปิดเมนู'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex md:hidden h-11 w-11 items-center justify-center rounded-md border border-[#E4DED3] text-[#1A1816] hover:bg-[#F2EEE6]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#E4DED3] bg-[#FAF8F4] px-4 py-4">
          <nav aria-label="เมนูมือถือ" className="flex flex-col gap-1">
            {navItems.map((item, idx) => {
              const isActive = idx < 3 && currentPage === item.id;
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleNavClick(item)}
                  className={`flex min-h-[44px] items-center justify-between rounded-md px-3 py-2 text-left text-sm font-medium ${
                    isActive
                      ? 'bg-[#F2EEE6] text-[#1A1816]'
                      : 'text-[#5C5750] hover:bg-[#F2EEE6]/60 hover:text-[#1A1816]'
                  }`}
                >
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
};
