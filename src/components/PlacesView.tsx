import React from 'react';
import { ArrowRight, Bookmark, Check, Plus, Search, X } from 'lucide-react';
import { CATEGORY_OPTIONS, Place, PlaceCategory } from '../data/places';
import { filterAndSortPlaces, SortOption } from '../utils/itinerary';
import { PlaceVisual } from './PlaceVisual';

interface PlacesViewProps {
  places: Place[];
  selectedCategory: 'all' | PlaceCategory;
  onCategoryChange: (cat: 'all' | PlaceCategory) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
  onlySaved: boolean;
  onToggleOnlySaved: () => void;
  savedIds: string[];
  planIds: string[];
  onSelectPlace: (placeId: string) => void;
  onToggleSave: (placeId: string) => void;
  onTogglePlan: (placeId: string) => void;
}

export const PlacesView: React.FC<PlacesViewProps> = ({
  places,
  selectedCategory,
  onCategoryChange,
  searchQuery,
  onSearchChange,
  sortBy,
  onSortChange,
  onlySaved,
  onToggleOnlySaved,
  savedIds,
  planIds,
  onSelectPlace,
  onToggleSave,
  onTogglePlan,
}) => {
  const baseFiltered = filterAndSortPlaces(places, {
    category: selectedCategory,
    query: searchQuery,
    sort: sortBy,
  });

  const visiblePlaces = onlySaved
    ? baseFiltered.filter((p) => savedIds.includes(p.id))
    : baseFiltered;

  const resetFilters = () => {
    onCategoryChange('all');
    onSearchChange('');
    onSortChange('recommended');
    if (onlySaved) onToggleOnlySaved();
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 pb-20">
      {/* Page Title & Count */}
      <div className="border-b border-[#E4DED3] pb-6">
        <p className="text-xs font-medium text-[#A16207]">สารบบสถานที่ช่อแฮ</p>
        <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <h1 className="text-3xl font-semibold tracking-tight text-[#1A1816] sm:text-4xl">
            สถานที่ท่องเที่ยว ที่กิน และชุมชน
          </h1>
          <p className="text-sm text-[#5C5750] tabular-nums">
            แสดง {visiblePlaces.length} จาก {places.length} แห่ง
          </p>
        </div>
      </div>

      {/* Filter, Search, and Sort Toolbar */}
      <div className="mt-6 flex flex-col gap-4">
        {/* Category Segmented Tabs */}
        <div
          role="tablist"
          aria-label="หมวดหมู่สถานที่"
          className="flex flex-wrap items-center gap-1.5 rounded-lg bg-[#F2EEE6] p-1.5"
        >
          {CATEGORY_OPTIONS.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => onCategoryChange(cat.id)}
                className={`rounded-md px-3.5 py-2 text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 ${
                  active
                    ? 'bg-[#FAF8F4] text-[#1A1816] shadow-xs'
                    : 'text-[#5C5750] hover:text-[#1A1816]'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Search + Sort + Saved Filter */}
        <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
          <div className="relative md:col-span-6">
            <label htmlFor="places-search" className="sr-only">
              ค้นหาสถานที่ เมนู หรือย่านในช่อแฮ
            </label>
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5C5750]"
              aria-hidden="true"
            />
            <input
              id="places-search"
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="ค้นหาชื่อสถานที่ เมนู หรือย่าน (เช่น น้ำเงี้ยว, คาเฟ่, หม้อห้อม)"
              className="h-11 w-full rounded-md border border-[#D6CEBE] bg-[#FAF8F4] pl-10 pr-10 text-sm text-[#1A1816] placeholder:text-[#8B8378] focus:border-[#A16207] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                aria-label="ล้างคำค้นหา"
                onClick={() => onSearchChange('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-[#5C5750] hover:text-[#1A1816] cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>

          <div className="md:col-span-3">
            <label htmlFor="places-sort" className="sr-only">
              เรียงลำดับสถานที่
            </label>
            <select
              id="places-sort"
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value as SortOption)}
              className="h-11 w-full rounded-md border border-[#D6CEBE] bg-[#FAF8F4] px-3 text-sm text-[#1A1816] focus:border-[#A16207] focus:outline-none cursor-pointer"
            >
              <option value="recommended">เรียงตาม: แนะนำสำหรับทริป</option>
              <option value="distance">เรียงตาม: ใกล้พระธาตุช่อแฮที่สุด</option>
              <option value="rating">เรียงตาม: คะแนนนิยมสูงสุด</option>
            </select>
          </div>

          <div className="md:col-span-3">
            <button
              type="button"
              aria-pressed={onlySaved}
              onClick={onToggleOnlySaved}
              className={`flex h-11 w-full items-center justify-center gap-2 rounded-md border px-4 text-sm font-medium cursor-pointer transition-colors ${
                onlySaved
                  ? 'border-[#1B365D] bg-[#1B365D] text-[#FAF8F4]'
                  : 'border-[#D6CEBE] bg-[#FAF8F4] text-[#1A1816] hover:bg-[#F2EEE6]'
              }`}
            >
              <Bookmark
                className="h-4 w-4"
                fill={onlySaved ? 'currentColor' : 'none'}
                aria-hidden="true"
              />
              <span className="whitespace-nowrap">
                เฉพาะที่บันทึกไว้ ({savedIds.length})
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Places Grid or Empty State */}
      {visiblePlaces.length === 0 ? (
        <div className="mt-12 rounded-xl border border-[#E4DED3] bg-[#F2EEE6] px-6 py-14 text-center">
          <p className="text-lg font-medium text-[#1A1816]">
            ไม่พบสถานที่ที่ตรงกับเงื่อนไขของคุณ
          </p>
          <p className="mt-2 text-sm text-[#5C5750]">
            ลองเปลี่ยนคำค้นหา หมวดหมู่ หรือปิดตัวกรองสถานที่ที่บันทึกไว้
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-6 rounded-md bg-[#1A1816] px-5 py-2.5 text-sm font-medium text-[#FAF8F4] cursor-pointer hover:bg-[#322E2A]"
          >
            ล้างตัวกรองทั้งหมด
          </button>
        </div>
      ) : (
        <div
          data-testid="places-grid"
          className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {visiblePlaces.map((place) => {
            const saved = savedIds.includes(place.id);
            const inPlan = planIds.includes(place.id);
            return (
              <article
                key={place.id}
                className="group flex flex-col overflow-hidden rounded-xl border border-[#E4DED3] bg-[#FAF8F4] transition-transform duration-200 hover:-translate-y-0.5"
              >
                <button
                  type="button"
                  onClick={() => onSelectPlace(place.id)}
                  className="relative aspect-[4/3] w-full overflow-hidden text-left cursor-pointer"
                >
                  <PlaceVisual
                    imageUrl={place.imageUrl}
                    illustrationType={place.illustrationType}
                    alt={place.name}
                    title={place.name}
                    className="h-full w-full"
                    imgClassName="transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                </button>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    {/* Zero-pill inline metadata */}
                    <div className="flex flex-wrap items-center gap-1.5 text-xs text-[#5C5750]">
                      <span className="font-medium text-[#A16207]">
                        {place.categoryLabel}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{place.distanceKm} กม.</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">★ {place.rating.toFixed(1)}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectPlace(place.id)}
                      className="mt-2 block text-left cursor-pointer"
                    >
                      <h2 className="text-lg font-semibold leading-snug text-[#1A1816] transition-colors group-hover:text-[#A16207]">
                        {place.name}
                      </h2>
                    </button>

                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#5C5750]">
                      {place.shortDesc}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-2 border-t border-[#E4DED3] pt-4">
                    <button
                      type="button"
                      onClick={() => onSelectPlace(place.id)}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1A1816] cursor-pointer hover:text-[#A16207]"
                    >
                      <span>ดูรายละเอียด</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        aria-label={
                          inPlan
                            ? `นำ ${place.name} ออกจากแผนเที่ยว`
                            : `เพิ่ม ${place.name} ลงแผนเที่ยว`
                        }
                        onClick={() => onTogglePlan(place.id)}
                        className={`inline-flex h-9 items-center gap-1 rounded-md px-2.5 text-xs font-medium cursor-pointer transition-colors ${
                          inPlan
                            ? 'bg-[#A16207]/15 text-[#78350F]'
                            : 'bg-[#F2EEE6] text-[#1A1816] hover:bg-[#E4DED3]'
                        }`}
                      >
                        {inPlan ? (
                          <>
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>ในแผน</span>
                          </>
                        ) : (
                          <>
                            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>เพิ่มแผน</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        aria-label={
                          saved
                            ? `ยกเลิกบันทึก ${place.name}`
                            : `บันทึก ${place.name}`
                        }
                        onClick={() => onToggleSave(place.id)}
                        className={`inline-flex h-9 w-9 items-center justify-center rounded-md border cursor-pointer transition-colors ${
                          saved
                            ? 'border-[#1B365D] bg-[#1B365D] text-[#FAF8F4]'
                            : 'border-[#E4DED3] text-[#5C5750] hover:bg-[#F2EEE6]'
                        }`}
                      >
                        <Bookmark
                          className="h-4 w-4"
                          fill={saved ? 'currentColor' : 'none'}
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
