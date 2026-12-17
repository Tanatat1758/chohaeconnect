import React, { useState } from 'react';
import { ArrowRight, Bookmark, Check, Compass, MapPin, Plus } from 'lucide-react';
import { Place } from '../data/places';
import { PlaceVisual } from './PlaceVisual';

interface HomeViewProps {
  places: Place[];
  planIds: string[];
  savedIds: string[];
  onSelectPlace: (placeId: string) => void;
  onGoToPlaces: (category?: 'all' | Place['category']) => void;
  onGoToItinerary: () => void;
  onTogglePlan: (placeId: string) => void;
  onToggleSave: (placeId: string) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  places,
  planIds,
  savedIds,
  onSelectPlace,
  onGoToPlaces,
  onGoToItinerary,
  onTogglePlan,
  onToggleSave,
}) => {
  const [activeMapPlaceId, setActiveMapPlaceId] = useState<string>(places[0]?.id ?? '');

  const leadPlace = places[0];
  const secondaryPlaces = places.slice(1, 4);
  const sunsetPlace = places.find((p) => p.id === 'doi-leng-viewpoint') ?? places[5];
  const activeMapPlace =
    places.find((p) => p.id === activeMapPlaceId) ?? places[0];

  const isInPlan = (id: string) => planIds.includes(id);
  const isSaved = (id: string) => savedIds.includes(id);

  return (
    <div className="pb-20">
      {/* 1. Split-Screen Editorial Hero */}
      <section className="mx-auto max-w-6xl px-4 pt-8 pb-10 sm:px-6 lg:px-8 lg:pt-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Left Typographic Anchor */}
          <div className="flex flex-col justify-between lg:col-span-5 py-2">
            <div>
              <p className="text-xs font-medium tracking-wider text-[#A16207]">
                ตำบลช่อแฮ · อำเภอเมืองแพร่ · จังหวัดแพร่
              </p>

              <h1 className="mt-4 text-4xl font-semibold leading-[1.14] tracking-tight text-[#1A1816] sm:text-5xl">
                ช่อแฮ Connect
                <span className="mt-2 block text-2xl font-normal text-[#5C5750] sm:text-3xl">
                  เชื่อมศรัทธา รสชาติ และขุนเขาเมืองแป้
                </span>
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#5C5750]">
                คู่มือคัดสรรที่เที่ยวศักดิ์สิทธิ์ ร้านน้ำเงี้ยวสูตรดั้งเดิม คาเฟ่เรือนไม้สัก
                และชุมชนหัตถกรรมหม้อห้อมรอบองค์พระธาตุช่อแฮ พร้อมจัดเส้นทางเที่ยว 1
                วันเต็มที่ปรับเวลาได้ตามจังหวะของคุณ
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onGoToPlaces('all')}
                className="inline-flex items-center gap-2.5 rounded-md bg-[#1A1816] px-6 py-3 text-sm font-medium text-[#FAF8F4] cursor-pointer transition-colors duration-150 hover:bg-[#322E2A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A16207]"
              >
                <span>สำรวจสถานที่ทั้งหมด</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onGoToItinerary}
                className="inline-flex items-center gap-2 px-3 py-3 text-sm font-medium text-[#1A1816] underline decoration-[#A16207]/60 underline-offset-4 cursor-pointer transition-colors hover:text-[#A16207]"
              >
                ดูแผนเที่ยว 1 วัน
              </button>
            </div>
          </div>

          {/* Right Full-Height Visual Anchor */}
          <div className="lg:col-span-7">
            <div className="group relative h-[320px] sm:h-[420px] lg:h-full lg:min-h-[460px] w-full overflow-hidden rounded-xl border border-[#E4DED3]">
              <PlaceVisual
                imageUrl={leadPlace.imageUrl}
                alt={leadPlace.name}
                title={leadPlace.name}
                priority
                className="h-full w-full"
                imgClassName="animate-ken-burns"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-6 text-[#FAF8F4]">
                <div>
                  <p className="text-xs text-[#FAF8F4]/80">
                    พระธาตุประจำปีเกิดปีขาล · ห่างตัวเมืองแพร่ 9 กม.
                  </p>
                  <p className="mt-1 text-lg font-medium">{leadPlace.name}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectPlace(leadPlace.id)}
                  className="shrink-0 rounded-md border border-[#FAF8F4]/35 bg-black/35 px-3.5 py-2 text-xs font-medium text-[#FAF8F4] backdrop-blur-xs cursor-pointer transition-colors hover:bg-[#FAF8F4] hover:text-[#1A1816]"
                >
                  อ่านรายละเอียด
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Operational Stats Strip (Below Hero Split) */}
        <div className="mt-8 grid grid-cols-2 border-y border-[#E4DED3] py-5 sm:grid-cols-4 gap-6">
          <div className="sm:border-r sm:border-[#E4DED3] sm:pr-4">
            <p className="font-mono text-2xl font-medium tabular-nums text-[#1A1816]">
              08
            </p>
            <p className="mt-1 text-xs text-[#5C5750]">จุดเช็กอินและร้านเด็ดช่อแฮ</p>
          </div>
          <div className="sm:border-r sm:border-[#E4DED3] sm:pr-4">
            <p className="font-mono text-2xl font-medium tabular-nums text-[#1A1816]">
              12 กม.
            </p>
            <p className="mt-1 text-xs text-[#5C5750]">รัศมีเส้นทางเชื่อมถึงกันสะดวก</p>
          </div>
          <div className="sm:border-r sm:border-[#E4DED3] sm:pr-4">
            <p className="font-mono text-2xl font-medium tabular-nums text-[#1A1816]">
              07:30–18:30
            </p>
            <p className="mt-1 text-xs text-[#5C5750]">ช่วงเวลาทองสำหรับเที่ยว 1 วัน</p>
          </div>
          <div>
            <p className="font-mono text-2xl font-medium tabular-nums text-[#1A1816]">
              4 หมวด
            </p>
            <p className="mt-1 text-xs text-[#5C5750]">
              ที่เที่ยว · ของกิน · คาเฟ่ · หม้อห้อม
            </p>
          </div>
        </div>
      </section>

      {/* 2. Subtle Animated Marquee Ribbon */}
      <div
        aria-hidden="true"
        className="overflow-hidden border-y border-[#E4DED3] bg-[#F2EEE6] py-3 text-xs font-medium tracking-wider text-[#5C5750]"
      >
        <div className="flex w-max animate-marquee whitespace-nowrap">
          <span className="px-6">
            วัดพระธาตุช่อแฮ · ขนมจีนน้ำเงี้ยวเมืองแป้ · เรือนไม้สักบ้านบัวหอม · น้ำตกแม่แคม · คุ้มหม้อห้อมแม่แสงจันทร์ · สันเขาดอยเล็ง · กาดเช้าช่อแฮ
          </span>
          <span className="px-6">
            วัดพระธาตุช่อแฮ · ขนมจีนน้ำเงี้ยวเมืองแป้ · เรือนไม้สักบ้านบัวหอม · น้ำตกแม่แคม · คุ้มหม้อห้อมแม่แสงจันทร์ · สันเขาดอยเล็ง · กาดเช้าช่อแฮ
          </span>
        </div>
      </div>

      {/* 3. Curated Editorial Bento Showcase */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between border-b border-[#E4DED3] pb-5">
          <div>
            <p className="text-xs font-medium text-[#A16207]">หมุดหมายคัดสรร</p>
            <h2 className="mt-1 text-2xl font-semibold tracking-tight text-[#1A1816] sm:text-3xl">
              ที่เที่ยว ที่กิน และงานคราฟต์ประจำถิ่น
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onGoToPlaces('all')}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1A1816] cursor-pointer hover:text-[#A16207] transition-colors self-start sm:self-auto"
          >
            <span>ดูทั้งหมด {places.length} แห่ง</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Large Lead Feature Card (Left 7 cols) */}
          {secondaryPlaces[0] && (
            <article className="group flex flex-col overflow-hidden rounded-xl border border-[#E4DED3] bg-[#FAF8F4] lg:col-span-7 transition-transform duration-300 hover:-translate-y-0.5">
              <button
                type="button"
                onClick={() => onSelectPlace(secondaryPlaces[0].id)}
                className="relative aspect-[16/11] w-full overflow-hidden text-left cursor-pointer"
              >
                <PlaceVisual
                  imageUrl={secondaryPlaces[0].imageUrl}
                  alt={secondaryPlaces[0].name}
                  title={secondaryPlaces[0].name}
                  className="h-full w-full"
                  imgClassName="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </button>
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#5C5750]">
                    <span className="font-medium text-[#A16207]">
                      {secondaryPlaces[0].categoryLabel}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">
                      ห่างวัดช่อแฮ {secondaryPlaces[0].distanceKm} กม.
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{secondaryPlaces[0].openHours}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectPlace(secondaryPlaces[0].id)}
                    className="mt-2.5 block text-left cursor-pointer"
                  >
                    <h3 className="text-xl font-semibold text-[#1A1816] transition-colors group-hover:text-[#A16207]">
                      {secondaryPlaces[0].name}
                    </h3>
                  </button>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#5C5750]">
                    {secondaryPlaces[0].shortDesc}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#E4DED3] pt-4">
                  <button
                    type="button"
                    onClick={() => onSelectPlace(secondaryPlaces[0].id)}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1A1816] cursor-pointer hover:text-[#A16207]"
                  >
                    <span>ดูรายละเอียดและเมนูแนะนำ</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onTogglePlan(secondaryPlaces[0].id)}
                    className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium cursor-pointer transition-colors ${
                      isInPlan(secondaryPlaces[0].id)
                        ? 'bg-[#A16207]/12 text-[#78350F]'
                        : 'bg-[#F2EEE6] text-[#1A1816] hover:bg-[#E4DED3]'
                    }`}
                  >
                    {isInPlan(secondaryPlaces[0].id) ? (
                      <>
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>อยู่ในแผนแล้ว</span>
                      </>
                    ) : (
                      <>
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>เพิ่มในแผน</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </article>
          )}

          {/* Stacked Companion Cards (Right 5 cols) */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            {secondaryPlaces.slice(1, 3).map((place) => (
              <article
                key={place.id}
                className="group flex flex-1 flex-col sm:flex-row lg:flex-row overflow-hidden rounded-xl border border-[#E4DED3] bg-[#FAF8F4] transition-transform duration-300 hover:-translate-y-0.5"
              >
                <button
                  type="button"
                  onClick={() => onSelectPlace(place.id)}
                  className="relative aspect-[4/3] sm:w-44 shrink-0 overflow-hidden cursor-pointer"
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
                    <div className="flex items-center gap-2 text-xs text-[#5C5750]">
                      <span className="font-medium text-[#A16207]">
                        {place.categoryLabel}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{place.distanceKm} กม.</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onSelectPlace(place.id)}
                      className="mt-1.5 block text-left cursor-pointer"
                    >
                      <h3 className="text-base font-semibold text-[#1A1816] group-hover:text-[#A16207] transition-colors">
                        {place.name}
                      </h3>
                    </button>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#5C5750]">
                      {place.shortDesc}
                    </p>
                  </div>

                  <div className="mt-3 flex items-center justify-between pt-2">
                    <button
                      type="button"
                      onClick={() => onSelectPlace(place.id)}
                      className="text-xs font-medium text-[#1A1816] underline decoration-[#E4DED3] underline-offset-4 cursor-pointer hover:text-[#A16207]"
                    >
                      รายละเอียด
                    </button>
                    <button
                      type="button"
                      aria-label={
                        isSaved(place.id)
                          ? `ยกเลิกบันทึก ${place.name}`
                          : `บันทึก ${place.name}`
                      }
                      onClick={() => onToggleSave(place.id)}
                      className={`inline-flex h-8 w-8 items-center justify-center rounded-md cursor-pointer transition-colors ${
                        isSaved(place.id)
                          ? 'bg-[#1B365D] text-[#FAF8F4]'
                          : 'text-[#5C5750] hover:bg-[#F2EEE6]'
                      }`}
                    >
                      <Bookmark
                        className="h-4 w-4"
                        fill={isSaved(place.id) ? 'currentColor' : 'none'}
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </div>
              </article>
            ))}

            {/* 4th Quick Highlight Tile: Craft / Nature */}
            {places[4] && (
              <article className="group flex flex-1 flex-col sm:flex-row overflow-hidden rounded-xl border border-[#E4DED3] bg-[#F2EEE6] transition-transform duration-300 hover:-translate-y-0.5">
                <button
                  type="button"
                  onClick={() => onSelectPlace(places[4].id)}
                  className="relative aspect-[4/3] sm:w-44 shrink-0 overflow-hidden cursor-pointer"
                >
                  <PlaceVisual
                    imageUrl={places[4].imageUrl}
                    alt={places[4].name}
                    title={places[4].name}
                    className="h-full w-full"
                    imgClassName="transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                </button>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#5C5750]">
                      <span className="font-medium text-[#1B365D]">
                        {places[4].categoryLabel}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{places[4].distanceKm} กม.</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onSelectPlace(places[4].id)}
                      className="mt-1.5 block text-left cursor-pointer"
                    >
                      <h3 className="text-base font-semibold text-[#1A1816] group-hover:text-[#1B365D] transition-colors">
                        {places[4].name}
                      </h3>
                    </button>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#5C5750]">
                      {places[4].shortDesc}
                    </p>
                  </div>
                  <div className="mt-3 flex items-center justify-between pt-2">
                    <button
                      type="button"
                      onClick={() => onSelectPlace(places[4].id)}
                      className="text-xs font-medium text-[#1A1816] underline decoration-[#D6CEBE] underline-offset-4 cursor-pointer hover:text-[#1B365D]"
                    >
                      ดูเวิร์กช็อปหม้อห้อม
                    </button>
                  </div>
                </div>
              </article>
            )}
          </div>
        </div>
      </section>

      {/* 4. Interactive Cho Hae Valley Route Map */}
      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="rounded-xl border border-[#E4DED3] bg-[#F2EEE6] p-6 sm:p-8">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between border-b border-[#DED6C8] pb-5">
            <div>
              <p className="text-xs font-medium text-[#A16207]">
                แผนผังเส้นทางแบบอินเทอร์แอกทีฟ
              </p>
              <h2 className="mt-1 text-2xl font-semibold text-[#1A1816]">
                เชื่อมต่อทุกจุดรอบดอยช่อแฮ
              </h2>
            </div>
            <p className="text-xs text-[#5C5750]">
              คลิกที่หมุดบนแผนผังเพื่อดูระยะทาง เวลาเปิด-ปิด และเพิ่มลงแผนเที่ยว
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            {/* Interactive SVG Topographic Map */}
            <div className="relative overflow-hidden rounded-lg border border-[#DED6C8] bg-[#FAF8F4] lg:col-span-7">
              <svg
                viewBox="0 0 100 80"
                className="h-[300px] sm:h-[360px] w-full select-none"
                role="img"
                aria-label="แผนผังจุดท่องเที่ยวรอบตำบลช่อแฮ"
              >
                {/* Topographic contour lines */}
                <path
                  d="M-5 20 Q25 10 52 24 T105 18"
                  fill="none"
                  stroke="#E8E1D3"
                  strokeWidth="0.5"
                />
                <path
                  d="M-5 35 Q30 22 60 38 T105 30"
                  fill="none"
                  stroke="#E8E1D3"
                  strokeWidth="0.5"
                />
                <path
                  d="M-5 58 Q35 45 65 62 T105 52"
                  fill="none"
                  stroke="#E8E1D3"
                  strokeWidth="0.5"
                />
                {/* Mae Sai stream line */}
                <path
                  d="M12 75 Q26 52 38 42 T85 16"
                  fill="none"
                  stroke="#1B365D"
                  strokeOpacity="0.16"
                  strokeWidth="1.2"
                  strokeDasharray="1.5 1.5"
                />
                {/* Cho Hae main road spine */}
                <path
                  d="M14 70 L22 68 L34 54 L42 49 L48 42 L66 66 M48 42 L82 28"
                  fill="none"
                  stroke="#A16207"
                  strokeOpacity="0.4"
                  strokeWidth="0.9"
                />

                {/* Compass watermark label (clean map legend) */}
                <text x="6" y="10" fontSize="2.8" fill="#7D756B">
                  ทิศเหนือ · ป่าสักแม่แคม
                </text>
                <text x="6" y="75" fontSize="2.8" fill="#7D756B">
                  เข้าสู่ตัวเมืองแพร่ (9 กม.)
                </text>

                {/* Interactive Place Pins */}
                {places.map((p, index) => {
                  const selected = p.id === activeMapPlace.id;
                  return (
                    <g
                      key={p.id}
                      transform={`translate(${p.mapPos.x}, ${p.mapPos.y})`}
                      className="cursor-pointer"
                      onClick={() => setActiveMapPlaceId(p.id)}
                    >
                      {selected && (
                        <circle
                          r="4.5"
                          fill="#A16207"
                          fillOpacity="0.18"
                        />
                      )}
                      <circle
                        r={selected ? '2.8' : '2.1'}
                        fill={
                          selected
                            ? '#A16207'
                            : p.category === 'food' || p.category === 'cafe'
                            ? '#1B365D'
                            : '#1A1816'
                        }
                        stroke="#FAF8F4"
                        strokeWidth="0.7"
                      />
                      <text
                        y="0.9"
                        textAnchor="middle"
                        fontSize="2.1"
                        fontWeight="600"
                        fill="#FAF8F4"
                      >
                        {index + 1}
                      </text>
                    </g>
                  );
                })}
              </svg>

              {/* Quick Pin Selector Strip */}
              <div className="flex flex-wrap gap-1.5 border-t border-[#E4DED3] bg-[#FAF8F4] px-3 py-2.5">
                {places.map((p, idx) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setActiveMapPlaceId(p.id)}
                    className={`rounded px-2.5 py-1 text-xs cursor-pointer transition-colors whitespace-nowrap ${
                      p.id === activeMapPlace.id
                        ? 'bg-[#1A1816] text-[#FAF8F4] font-medium'
                        : 'bg-[#F2EEE6] text-[#5C5750] hover:text-[#1A1816]'
                    }`}
                  >
                    <span className="font-mono tabular-nums mr-1">{idx + 1}.</span>
                    {p.name.split(' ')[0]}
                  </button>
                ))}
              </div>
            </div>

            {/* Active Pin Preview Card */}
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-xl border border-[#DED6C8] bg-[#FAF8F4]">
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <PlaceVisual
                    imageUrl={activeMapPlace.imageUrl}
                    illustrationType={activeMapPlace.illustrationType}
                    alt={activeMapPlace.name}
                    title={activeMapPlace.name}
                    className="h-full w-full"
                  />
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-2 text-xs text-[#5C5750]">
                    <span className="font-medium text-[#A16207]">
                      {activeMapPlace.categoryLabel}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{activeMapPlace.zone}</span>
                  </div>
                  <h3 className="mt-1.5 text-lg font-semibold text-[#1A1816]">
                    {activeMapPlace.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5C5750]">
                    {activeMapPlace.shortDesc}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#5C5750] tabular-nums">
                    <span>เปิด {activeMapPlace.openHours}</span>
                    <span>แนะนำ {activeMapPlace.durationMinutes} นาที</span>
                    <span>ห่างจุดศูนย์กลาง {activeMapPlace.distanceKm} กม.</span>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-[#E4DED3] pt-4">
                    <button
                      type="button"
                      onClick={() => onSelectPlace(activeMapPlace.id)}
                      className="inline-flex items-center gap-1.5 rounded-md bg-[#1A1816] px-4 py-2 text-xs font-medium text-[#FAF8F4] cursor-pointer hover:bg-[#322E2A]"
                    >
                      <span>เปิดหน้ารายละเอียด</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onTogglePlan(activeMapPlace.id)}
                      className="inline-flex items-center gap-1.5 rounded-md border border-[#D6CEBE] px-3.5 py-2 text-xs font-medium text-[#1A1816] cursor-pointer hover:bg-[#F2EEE6]"
                    >
                      {isInPlan(activeMapPlace.id) ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#A16207]" aria-hidden="true" />
                          <span>อยู่ในแผนเที่ยวแล้ว</span>
                        </>
                      ) : (
                        <>
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>เพิ่มลงแผน 1 วัน</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. 1-Day Trip Editorial Invitation Banner */}
      <section className="mx-auto max-w-6xl px-4 pt-6 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 overflow-hidden rounded-xl bg-[#1A1816] text-[#FAF8F4] lg:grid-cols-12">
          <div className="flex flex-col justify-between p-8 sm:p-10 lg:col-span-7">
            <div>
              <p className="text-xs font-medium tracking-wider text-[#D4A024]">
                เส้นทางแนะนำ 1 วันเต็ม
              </p>
              <h2 className="mt-3 text-2xl font-semibold leading-snug sm:text-3xl">
                07:30 ถึง 18:15 น. เที่ยวช่อแฮครบทั้งไหว้พระ กินน้ำเงี้ยว และชมวิวพระอาทิตย์ตก
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#D6CFC4]">
                เลือกสไตล์การเดินทางที่ตรงใจ ปรับสลับลำดับจุดแวะ เพิ่มร้านโปรดจากหน้ารายละเอียด
                แล้วระบบจะคำนวณเวลาเดินทางและงบประมาณตลอดวันให้อัตโนมัติ
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onGoToItinerary}
                className="inline-flex items-center gap-2 rounded-md bg-[#D4A024] px-6 py-3 text-sm font-medium text-[#1A1816] cursor-pointer transition-colors hover:bg-[#E5B336]"
              >
                <Compass className="h-4 w-4" aria-hidden="true" />
                <span>จัดแผนเที่ยว 1 วันตอนนี้</span>
              </button>
              <span className="inline-flex items-center gap-1.5 text-xs text-[#D6CFC4] tabular-nums">
                <MapPin className="h-3.5 w-3.5 text-[#D4A024]" aria-hidden="true" />
                อยู่ในแผนปัจจุบัน {planIds.length} จุดแวะ
              </span>
            </div>
          </div>

          <div className="relative min-h-[240px] lg:col-span-5">
            <PlaceVisual
              imageUrl={sunsetPlace.imageUrl}
              alt={sunsetPlace.name}
              title={sunsetPlace.name}
              className="h-full w-full"
            />
          </div>
        </div>
      </section>
    </div>
  );
};
