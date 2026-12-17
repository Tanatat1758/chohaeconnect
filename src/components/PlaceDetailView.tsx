import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Check,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Plus,
  Stamp,
  X,
} from 'lucide-react';
import { Place } from '../data/places';
import { PlaceVisual } from './PlaceVisual';

interface PlaceDetailViewProps {
  place: Place;
  allPlaces: Place[];
  isInPlan: boolean;
  isSaved: boolean;
  isStamped: boolean;
  onTogglePlan: (placeId: string) => void;
  onToggleSave: (placeId: string) => void;
  onToggleStamp: (placeId: string) => void;
  onSelectPlace: (placeId: string) => void;
  onBackToPlaces: () => void;
  onGoToItinerary: () => void;
}

export const PlaceDetailView: React.FC<PlaceDetailViewProps> = ({
  place,
  allPlaces,
  isInPlan,
  isSaved,
  isStamped,
  onTogglePlan,
  onToggleSave,
  onToggleStamp,
  onSelectPlace,
  onBackToPlaces,
  onGoToItinerary,
}) => {
  const [activeGalleryIdx, setActiveGalleryIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  // Reset gallery index when place changes
  useEffect(() => {
    setActiveGalleryIdx(0);
    setLightboxOpen(false);
  }, [place.id]);

  // Keyboard support for Lightbox
  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxOpen(false);
      } else if (e.key === 'ArrowRight') {
        setActiveGalleryIdx((i) => (i + 1) % place.gallery.length);
      } else if (e.key === 'ArrowLeft') {
        setActiveGalleryIdx(
          (i) => (i - 1 + place.gallery.length) % place.gallery.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxOpen, place.gallery.length]);

  const activeMedia = place.gallery[activeGalleryIdx] ?? {
    url: place.imageUrl,
    illustrationType: place.illustrationType,
    caption: place.name,
  };

  const nearbyPlaces = place.nearbyIds
    .map((id) => allPlaces.find((p) => p.id === id))
    .filter((p): p is Place => Boolean(p));

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 pb-20">
      {/* Breadcrumb Navigation */}
      <nav
        aria-label="ลำดับเส้นทางหน้า"
        className="flex flex-wrap items-center gap-2 text-xs text-[#5C5750]"
      >
        <button
          type="button"
          onClick={onBackToPlaces}
          className="inline-flex items-center gap-1.5 font-medium text-[#1A1816] cursor-pointer hover:text-[#A16207]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>กลับไปหน้าสถานที่</span>
        </button>
        <span aria-hidden="true">/</span>
        <span>{place.categoryLabel}</span>
        <span aria-hidden="true">/</span>
        <span className="text-[#1A1816] font-medium truncate max-w-[240px]">
          {place.name}
        </span>
      </nav>

      {/* Top Hero Split: Visual Gallery + Accession Metadata */}
      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
        {/* Left 7 Cols: Media Viewer & Gallery */}
        <div className="lg:col-span-7">
          <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-[#E4DED3] bg-[#ECE6DA]">
            <PlaceVisual
              imageUrl={activeMedia.url}
              illustrationType={activeMedia.illustrationType}
              alt={activeMedia.caption}
              title={place.name}
              priority
              className="h-full w-full"
            />
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              aria-label="ขยายดูภาพเต็มจอ"
              className="absolute right-4 bottom-4 inline-flex items-center gap-1.5 rounded-md border border-[#FAF8F4]/35 bg-black/55 px-3 py-1.5 text-xs font-medium text-[#FAF8F4] backdrop-blur-xs cursor-pointer transition-colors hover:bg-black/80"
            >
              <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>ขยายดูภาพ</span>
            </button>
          </div>

          <p className="mt-2.5 text-xs italic text-[#5C5750]">
            ภาพที่ {activeGalleryIdx + 1} — {activeMedia.caption}
          </p>

          {place.gallery.length > 1 && (
            <div className="mt-4 flex gap-3">
              {place.gallery.map((item, idx) => (
                <button
                  key={item.caption}
                  type="button"
                  onClick={() => setActiveGalleryIdx(idx)}
                  className={`relative h-16 w-24 overflow-hidden rounded-md border cursor-pointer transition-all ${
                    idx === activeGalleryIdx
                      ? 'border-[#A16207] ring-2 ring-[#A16207]/25'
                      : 'border-[#E4DED3] opacity-75 hover:opacity-100'
                  }`}
                >
                  <PlaceVisual
                    imageUrl={item.url}
                    illustrationType={item.illustrationType}
                    alt={item.caption}
                    className="h-full w-full"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right 5 Cols: Title, Actions & Accession Metadata Grid */}
        <div className="lg:col-span-5">
          <div className="flex items-center gap-2 text-xs text-[#5C5750]">
            <span className="font-medium text-[#A16207]">{place.categoryLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{place.zone}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">★ {place.rating.toFixed(1)}</span>
          </div>

          <h1 className="mt-2 text-3xl font-semibold leading-tight tracking-tight text-[#1A1816]">
            {place.name}
          </h1>
          <p className="mt-1 text-xs font-mono text-[#7D756B]">
            {place.englishSubtitle}
          </p>

          <p className="mt-4 text-sm leading-relaxed text-[#5C5750]">
            {place.shortDesc}
          </p>

          {/* Primary & Secondary Actions */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onTogglePlan(place.id)}
              className={`inline-flex flex-1 min-w-[190px] items-center justify-center gap-2 rounded-md px-5 py-3 text-sm font-medium cursor-pointer transition-colors ${
                isInPlan
                  ? 'bg-[#A16207] text-[#FAF8F4] hover:bg-[#854D0E]'
                  : 'bg-[#1A1816] text-[#FAF8F4] hover:bg-[#322E2A]'
              }`}
            >
              {isInPlan ? (
                <>
                  <Check className="h-4 w-4" aria-hidden="true" />
                  <span>อยู่ในแผนเที่ยว 1 วันแล้ว</span>
                </>
              ) : (
                <>
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  <span>เพิ่มลงแผนเที่ยว 1 วัน</span>
                </>
              )}
            </button>

            <button
              type="button"
              aria-label={isSaved ? 'ยกเลิกบันทึกสถานที่นี้' : 'บันทึกสถานที่นี้'}
              onClick={() => onToggleSave(place.id)}
              className={`inline-flex h-11 items-center gap-2 rounded-md border px-4 text-sm font-medium cursor-pointer transition-colors ${
                isSaved
                  ? 'border-[#1B365D] bg-[#1B365D] text-[#FAF8F4]'
                  : 'border-[#D6CEBE] bg-[#FAF8F4] text-[#1A1816] hover:bg-[#F2EEE6]'
              }`}
            >
              <Bookmark
                className="h-4 w-4"
                fill={isSaved ? 'currentColor' : 'none'}
                aria-hidden="true"
              />
              <span>{isSaved ? 'บันทึกแล้ว' : 'บันทึก'}</span>
            </button>
          </div>

          {isInPlan && (
            <button
              type="button"
              onClick={onGoToItinerary}
              className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-[#A16207] cursor-pointer hover:underline"
            >
              <span>ไปจัดลำดับเวลาในหน้าแผนเที่ยว 1 วัน</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}

          {/* Operational Accession Metadata Grid */}
          <dl className="mt-7 divide-y divide-[#E4DED3] border-y border-[#E4DED3] text-sm">
            <div className="flex justify-between gap-4 py-3">
              <dt className="text-[#5C5750]">เวลาเปิด-ปิด</dt>
              <dd className="font-medium tabular-nums text-[#1A1816]">
                {place.openHours}
              </dd>
            </div>
            <div className="flex justify-between gap-4 py-3">
              <dt className="text-[#5C5750]">ช่วงเวลาแนะนำ</dt>
              <dd className="font-medium text-[#1A1816] text-right">
                {place.bestTime}
              </dd>
            </div>
            <div className="flex justify-between gap-4 py-3">
              <dt className="text-[#5C5750]">เวลาเที่ยวโดยประมาณ</dt>
              <dd className="font-medium tabular-nums text-[#1A1816]">
                {place.durationMinutes} นาที
              </dd>
            </div>
            <div className="flex justify-between gap-4 py-3">
              <dt className="text-[#5C5750]">ระยะห่างจากวัดพระธาตุช่อแฮ</dt>
              <dd className="font-medium tabular-nums text-[#1A1816]">
                {place.distanceKm} กม.
              </dd>
            </div>
            <div className="flex justify-between gap-4 py-3">
              <dt className="text-[#5C5750]">งบประมาณ</dt>
              <dd className="font-medium tabular-nums text-[#1A1816] text-right">
                {place.budgetLabel}
              </dd>
            </div>
            <div className="flex justify-between gap-4 py-3">
              <dt className="text-[#5C5750]">พิกัด GPS</dt>
              <dd className="font-mono text-xs tabular-nums text-[#5C5750]">
                {place.coordinates}
              </dd>
            </div>
          </dl>
        </div>
      </div>

      {/* Editorial Story & Margin Local Tip (70 / 30 Asymmetric) */}
      <div className="mt-14 grid grid-cols-1 gap-10 border-t border-[#E4DED3] pt-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 className="text-xl font-semibold text-[#1A1816]">
            เรื่องราวและเสน่ห์ประจำสถานที่
          </h2>
          <div className="mt-4 max-w-prose space-y-4 text-base leading-[1.8] text-[#35312C]">
            {place.story.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          {/* Numbered Highlights */}
          <h3 className="mt-10 text-lg font-semibold text-[#1A1816]">
            ไฮไลต์ที่ไม่ควรพลาด
          </h3>
          <div className="mt-4 divide-y divide-[#E4DED3] border-y border-[#E4DED3]">
            {place.highlights.map((item, idx) => (
              <div key={item.title} className="flex gap-4 py-4">
                <span className="font-mono text-sm font-medium tabular-nums text-[#A16207]">
                  0{idx + 1}.
                </span>
                <div>
                  <p className="text-sm font-semibold text-[#1A1816]">
                    {item.title}
                  </p>
                  <p className="mt-1 text-sm text-[#5C5750]">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Margin Sidebar: Local Tip + Interactive Cho Hae Stamp */}
        <aside className="space-y-6 lg:col-span-5">
          <div className="rounded-xl border border-[#E4DED3] bg-[#F2EEE6] p-6">
            <p className="text-xs font-medium text-[#A16207]">
              คำแนะนำจากคนช่อแฮ
            </p>
            <p className="mt-2.5 text-sm leading-relaxed text-[#1A1816]">
              {place.localTip}
            </p>
          </div>

          {/* Interactive Cho Hae Blessing Stamp */}
          <div className="relative overflow-hidden rounded-xl border border-[#E4DED3] bg-[#FAF8F4] p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-[#1B365D]">
                  สมุดสะสมตราประทับช่อแฮ
                </p>
                <h3 className="mt-1 text-base font-semibold text-[#1A1816]">
                  {isStamped
                    ? 'ประทับตราจุดนี้เรียบร้อยแล้ว'
                    : 'เช็กอินจุดหมายนี้ในสมุดทริป'}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#5C5750]">
                  เก็บตราประทับให้ครบจุดแวะสำคัญในตำบลช่อแฮเพื่อบันทึกความทรงจำ
                </p>
              </div>

              {isStamped && (
                <div
                  aria-hidden="true"
                  className="animate-stamp-pop shrink-0 rounded-full border-2 border-[#78350F] bg-[#A16207]/12 px-3 py-2 text-center text-[11px] font-semibold leading-tight text-[#78350F]"
                >
                  ช่อแฮ
                  <span className="block">เยือนแล้ว</span>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => onToggleStamp(place.id)}
              className={`mt-5 inline-flex items-center gap-2 rounded-md px-4 py-2 text-xs font-medium cursor-pointer transition-colors ${
                isStamped
                  ? 'border border-[#D6CEBE] bg-[#F2EEE6] text-[#1A1816] hover:bg-[#E4DED3]'
                  : 'bg-[#1B365D] text-[#FAF8F4] hover:bg-[#152B4B]'
              }`}
            >
              <Stamp className="h-4 w-4" aria-hidden="true" />
              <span>{isStamped ? 'ยกเลิกตราประทับ' : 'ประทับตราเช็กอิน'}</span>
            </button>
          </div>
        </aside>
      </div>

      {/* Nearby Places Section */}
      {nearbyPlaces.length > 0 && (
        <section className="mt-14 border-t border-[#E4DED3] pt-10">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-xs font-medium text-[#A16207]">เชื่อมเส้นทางต่อ</p>
              <h2 className="mt-1 text-2xl font-semibold text-[#1A1816]">
                จุดหมายใกล้เคียงที่แวะต่อได้ทันที
              </h2>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {nearbyPlaces.map((near) => (
              <article
                key={near.id}
                className="group overflow-hidden rounded-xl border border-[#E4DED3] bg-[#FAF8F4] transition-transform duration-200 hover:-translate-y-0.5"
              >
                <button
                  type="button"
                  onClick={() => onSelectPlace(near.id)}
                  className="aspect-[4/3] w-full overflow-hidden text-left cursor-pointer"
                >
                  <PlaceVisual
                    imageUrl={near.imageUrl}
                    illustrationType={near.illustrationType}
                    alt={near.name}
                    title={near.name}
                    className="h-full w-full"
                    imgClassName="transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </button>
                <div className="p-4">
                  <p className="text-xs text-[#5C5750]">
                    <span className="font-medium text-[#A16207]">
                      {near.categoryLabel}
                    </span>{' '}
                    · {near.distanceKm} กม.
                  </p>
                  <button
                    type="button"
                    onClick={() => onSelectPlace(near.id)}
                    className="mt-1.5 block text-left cursor-pointer"
                  >
                    <h3 className="text-base font-semibold text-[#1A1816] group-hover:text-[#A16207]">
                      {near.name}
                    </h3>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Fullscreen Lightbox Modal */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="ดูภาพขนาดเต็ม"
          className="fixed inset-0 z-50 flex flex-col justify-between bg-black/92 p-4 sm:p-6 text-[#FAF8F4]"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono tabular-nums text-[#D6CFC4]">
              {activeGalleryIdx + 1} / {place.gallery.length}
            </span>
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="ปิดหน้าต่างรูปภาพ"
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/20 text-white cursor-pointer hover:bg-white/10"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div className="relative mx-auto flex max-h-[76vh] w-full max-w-5xl items-center justify-center">
            {place.gallery.length > 1 && (
              <button
                type="button"
                aria-label="ภาพก่อนหน้า"
                onClick={() =>
                  setActiveGalleryIdx(
                    (i) => (i - 1 + place.gallery.length) % place.gallery.length
                  )
                }
                className="mr-3 hidden sm:inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-white/20 text-white cursor-pointer hover:bg-white/10"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
            )}

            <div className="aspect-[4/3] max-h-[74vh] w-full overflow-hidden rounded-lg">
              <PlaceVisual
                imageUrl={activeMedia.url}
                illustrationType={activeMedia.illustrationType}
                alt={activeMedia.caption}
                title={place.name}
                className="h-full w-full"
              />
            </div>

            {place.gallery.length > 1 && (
              <button
                type="button"
                aria-label="ภาพถัดไป"
                onClick={() =>
                  setActiveGalleryIdx((i) => (i + 1) % place.gallery.length)
                }
                className="ml-3 hidden sm:inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-white/20 text-white cursor-pointer hover:bg-white/10"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            )}
          </div>

          <p className="text-center text-sm text-[#D6CFC4]">
            {activeMedia.caption}
          </p>
        </div>
      )}
    </div>
  );
};
