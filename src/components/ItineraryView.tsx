import React, { useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  Check,
  Copy,
  Plus,
  RotateCcw,
  Stamp,
  Trash2,
} from 'lucide-react';
import { Place } from '../data/places';
import {
  buildItinerarySummary,
  formatMinutesToTime,
  ROUTE_PRESETS,
  RoutePresetId,
} from '../utils/itinerary';
import { PlaceVisual } from './PlaceVisual';

interface ItineraryViewProps {
  allPlaces: Place[];
  planIds: string[];
  startTimeMinutes: number;
  stampedIds: string[];
  onApplyPreset: (presetId: RoutePresetId) => void;
  onChangeStartTime: (minutes: number) => void;
  onMoveStop: (index: number, direction: 'up' | 'down') => void;
  onRemoveStop: (placeId: string) => void;
  onAddStop: (placeId: string) => void;
  onResetDefault: () => void;
  onSelectPlace: (placeId: string) => void;
  onGoToPlaces: () => void;
  onToggleStamp: (placeId: string) => void;
}

const START_TIME_OPTIONS = [
  { label: '07:00 น. (รับแสงเช้า)', minutes: 7 * 60 },
  { label: '07:30 น. (เวลาแนะนำ)', minutes: 7 * 60 + 30 },
  { label: '08:00 น. (สบายๆ)', minutes: 8 * 60 },
  { label: '08:30 น. (สายเล็กน้อย)', minutes: 8 * 60 + 30 },
  { label: '09:00 น. (เริ่มช่วงสาย)', minutes: 9 * 60 },
];

export const ItineraryView: React.FC<ItineraryViewProps> = ({
  allPlaces,
  planIds,
  startTimeMinutes,
  stampedIds,
  onApplyPreset,
  onChangeStartTime,
  onMoveStop,
  onRemoveStop,
  onAddStop,
  onResetDefault,
  onSelectPlace,
  onGoToPlaces,
  onToggleStamp,
}) => {
  const [copied, setCopied] = useState(false);

  const summary = buildItinerarySummary(planIds, allPlaces, startTimeMinutes);
  const availablePlaces = allPlaces.filter((p) => !planIds.includes(p.id));

  const totalHours = Math.floor(summary.totalDurationMinutes / 60);
  const totalRemMinutes = summary.totalDurationMinutes % 60;

  const handleCopySummary = async () => {
    const lines = [
      'แผนเที่ยวช่อแฮ 1 วัน — ช่อแฮ Connect (จ.แพร่)',
      `เริ่มเวลา ${formatMinutesToTime(startTimeMinutes)} น. ถึง ${summary.endTime} น.`,
      '',
      ...summary.stops.map(
        (stop, idx) =>
          `${idx + 1}. ${stop.startTime}–${stop.endTime} น. | ${stop.place.name} (${stop.place.zone})`
      ),
      '',
      `ระยะทางรวมประมาณ ${summary.totalTravelKm} กม. · งบประมาณ ${summary.budgetMinTotal}–${summary.budgetMaxTotal} บาท`,
    ];

    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 pb-20">
      {/* Header */}
      <div className="flex flex-col gap-4 border-b border-[#E4DED3] pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-medium text-[#A16207]">
            เส้นทางท่องเที่ยวประจำวัน
          </p>
          <h1 className="mt-1.5 text-3xl font-semibold tracking-tight text-[#1A1816] sm:text-4xl">
            แผนเที่ยวช่อแฮ 1 วันเต็ม
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[#5C5750]">
            เลือกเส้นทางต้นแบบหรือสลับลำดับจุดแวะด้วยตนเอง ระบบจะคำนวณช่วงเวลา
            ระยะทางระหว่างจุด และงบประมาณตลอดวันให้อัตโนมัติ
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={handleCopySummary}
            disabled={summary.stops.length === 0}
            className="inline-flex items-center gap-1.5 rounded-md border border-[#D6CEBE] bg-[#FAF8F4] px-3.5 py-2 text-xs font-medium text-[#1A1816] cursor-pointer transition-colors hover:bg-[#F2EEE6] disabled:opacity-50"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#A16207]" aria-hidden="true" />
                <span>คัดลอกสรุปแผนแล้ว</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                <span>คัดลอกสรุปแผน</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onResetDefault}
            className="inline-flex items-center gap-1.5 rounded-md border border-[#D6CEBE] bg-[#FAF8F4] px-3.5 py-2 text-xs font-medium text-[#5C5750] cursor-pointer transition-colors hover:bg-[#F2EEE6] hover:text-[#1A1816]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>รีเซ็ตเส้นทางแนะนำ</span>
          </button>
        </div>
      </div>

      {/* Route Presets & Start Time Picker */}
      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <p className="mb-2 text-xs font-medium text-[#5C5750]">
            เลือกเส้นทางแนะนำตามสไตล์ทริป
          </p>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
            {ROUTE_PRESETS.map((preset) => {
              const matchesPreset =
                preset.placeIds.length === planIds.length &&
                preset.placeIds.every((id, idx) => planIds[idx] === id);
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => onApplyPreset(preset.id)}
                  className={`rounded-lg border p-3.5 text-left cursor-pointer transition-colors ${
                    matchesPreset
                      ? 'border-[#A16207] bg-[#F2EEE6]'
                      : 'border-[#E4DED3] bg-[#FAF8F4] hover:bg-[#F2EEE6]/60'
                  }`}
                >
                  <p className="text-sm font-semibold text-[#1A1816]">
                    {preset.title}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#5C5750]">
                    {preset.subtitle}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-4">
          <label
            htmlFor="itinerary-start-time"
            className="mb-2 block text-xs font-medium text-[#5C5750]"
          >
            เวลาออกเดินทางจุดแรก
          </label>
          <select
            id="itinerary-start-time"
            value={startTimeMinutes}
            onChange={(e) => onChangeStartTime(Number(e.target.value))}
            className="h-11 w-full rounded-md border border-[#D6CEBE] bg-[#FAF8F4] px-3 text-sm text-[#1A1816] focus:border-[#A16207] focus:outline-none cursor-pointer"
          >
            {START_TIME_OPTIONS.map((opt) => (
              <option key={opt.minutes} value={opt.minutes}>
                {opt.label}
              </option>
            ))}
          </select>

          <div className="mt-2.5 flex items-center justify-between rounded-md border border-[#E4DED3] bg-[#F2EEE6] px-3.5 py-2 text-xs">
            <span className="inline-flex items-center gap-1.5 text-[#1B365D] font-medium">
              <Stamp className="h-3.5 w-3.5" aria-hidden="true" />
              ตราประทับช่อแฮสะสม
            </span>
            <span className="font-mono font-medium tabular-nums text-[#1A1816]">
              {stampedIds.length} / {allPlaces.length} จุด
            </span>
          </div>
        </div>
      </div>

      {/* 4-Column Live Trip Summary Metrics */}
      <div
        data-testid="itinerary-summary"
        className="mt-6 grid grid-cols-2 gap-4 rounded-xl border border-[#E4DED3] bg-[#F2EEE6] p-5 sm:grid-cols-4"
      >
        <div>
          <p className="text-xs text-[#5C5750]">จำนวนจุดแวะ</p>
          <p className="mt-1 font-mono text-2xl font-medium tabular-nums text-[#1A1816]">
            {summary.stops.length} จุด
          </p>
        </div>
        <div>
          <p className="text-xs text-[#5C5750]">ระยะเวลารวมทั้งวัน</p>
          <p className="mt-1 font-mono text-2xl font-medium tabular-nums text-[#1A1816]">
            {summary.stops.length > 0
              ? `${totalHours} ชม. ${totalRemMinutes} น.`
              : '0 ชม.'}
          </p>
        </div>
        <div>
          <p className="text-xs text-[#5C5750]">ระยะทางเชื่อมจุดแวะ</p>
          <p className="mt-1 font-mono text-2xl font-medium tabular-nums text-[#1A1816]">
            {summary.totalTravelKm} กม.
          </p>
        </div>
        <div>
          <p className="text-xs text-[#5C5750]">งบประมาณโดยประมาณ</p>
          <p className="mt-1 font-mono text-2xl font-medium tabular-nums text-[#1A1816]">
            {summary.budgetMinTotal}–{summary.budgetMaxTotal} ฿
          </p>
        </div>
      </div>

      {/* Main Content: Left Timeline (8 Cols) + Right Available Stops (4 Cols) */}
      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Chronological Timeline */}
        <div className="lg:col-span-8">
          <div className="flex items-center justify-between border-b border-[#E4DED3] pb-3">
            <h2 className="text-lg font-semibold text-[#1A1816]">
              ตารางเวลาเดินทาง ({formatMinutesToTime(startTimeMinutes)} –{' '}
              {summary.endTime} น.)
            </h2>
          </div>

          {summary.stops.length === 0 ? (
            <div className="mt-6 rounded-xl border border-[#E4DED3] bg-[#FAF8F4] px-6 py-12 text-center">
              <p className="text-base font-medium text-[#1A1816]">
                ยังไม่มีสถานที่ในแผนเที่ยว 1 วันของคุณ
              </p>
              <p className="mt-1.5 text-sm text-[#5C5750]">
                เลือกเพิ่มจุดแวะจากรายการด้านข้าง หรือเลือกจากหน้าสถานที่ทั้งหมด
              </p>
              <div className="mt-5 flex justify-center gap-3">
                <button
                  type="button"
                  onClick={onResetDefault}
                  className="rounded-md bg-[#1A1816] px-4 py-2 text-xs font-medium text-[#FAF8F4] cursor-pointer hover:bg-[#322E2A]"
                >
                  ใช้เส้นทางแนะนำอัตโนมัติ
                </button>
                <button
                  type="button"
                  onClick={onGoToPlaces}
                  className="rounded-md border border-[#D6CEBE] px-4 py-2 text-xs font-medium text-[#1A1816] cursor-pointer hover:bg-[#F2EEE6]"
                >
                  ไปเลือกสถานที่
                </button>
              </div>
            </div>
          ) : (
            <ol data-testid="itinerary-timeline" className="mt-6 space-y-4">
              {summary.stops.map((stop, idx) => {
                const stamped = stampedIds.includes(stop.place.id);
                return (
                  <li key={stop.place.id} className="space-y-2">
                    {/* Travel segment between stops */}
                    {idx > 0 && (
                      <div className="flex items-center gap-3 pl-4 text-xs text-[#5C5750] tabular-nums">
                        <span className="h-4 w-px bg-[#D6CEBE]" aria-hidden="true" />
                        <span>
                          เดินทางต่อประมาณ {stop.travelMinutesFromPrev} นาที (
                          {stop.distanceFromPrevKm} กม.)
                        </span>
                      </div>
                    )}

                    <div className="flex flex-col gap-4 rounded-xl border border-[#E4DED3] bg-[#FAF8F4] p-4 sm:flex-row sm:items-center">
                      {/* Time Column */}
                      <div className="flex items-center justify-between sm:w-28 sm:flex-col sm:items-start sm:justify-center shrink-0 sm:border-r sm:border-[#E4DED3] sm:pr-4">
                        <span className="font-mono text-xs font-medium text-[#A16207] tabular-nums">
                          จุดที่ 0{idx + 1}
                        </span>
                        <span className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-[#1A1816]">
                          {stop.startTime}–{stop.endTime}
                        </span>
                        <span className="text-[11px] text-[#5C5750] tabular-nums">
                          {stop.place.durationMinutes} นาที
                        </span>
                      </div>

                      {/* Thumbnail */}
                      <button
                        type="button"
                        onClick={() => onSelectPlace(stop.place.id)}
                        className="relative h-24 w-full sm:h-20 sm:w-28 shrink-0 overflow-hidden rounded-lg border border-[#E4DED3] cursor-pointer"
                      >
                        <PlaceVisual
                          imageUrl={stop.place.imageUrl}
                          illustrationType={stop.place.illustrationType}
                          alt={stop.place.name}
                          title={stop.place.name}
                          className="h-full w-full"
                        />
                      </button>

                      {/* Info */}
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-1.5 text-xs text-[#5C5750]">
                          <span className="font-medium text-[#A16207]">
                            {stop.place.categoryLabel}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{stop.place.zone}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => onSelectPlace(stop.place.id)}
                          className="mt-1 block text-left cursor-pointer"
                        >
                          <h3 className="text-base font-semibold text-[#1A1816] hover:text-[#A16207] truncate">
                            {stop.place.name}
                          </h3>
                        </button>
                        <p className="mt-1 text-xs text-[#5C5750] tabular-nums">
                          งบประมาณ: {stop.place.budgetLabel}
                        </p>
                      </div>

                      {/* Reorder, Stamp & Remove Controls */}
                      <div className="flex items-center gap-1.5 self-end sm:self-center shrink-0">
                        <button
                          type="button"
                          aria-label={`ประทับตรา ${stop.place.name}`}
                          onClick={() => onToggleStamp(stop.place.id)}
                          className={`inline-flex h-9 w-9 items-center justify-center rounded-md border cursor-pointer transition-colors ${
                            stamped
                              ? 'border-[#1B365D] bg-[#1B365D] text-[#FAF8F4]'
                              : 'border-[#E4DED3] text-[#5C5750] hover:bg-[#F2EEE6]'
                          }`}
                        >
                          <Stamp className="h-4 w-4" aria-hidden="true" />
                        </button>

                        <button
                          type="button"
                          aria-label={`เลื่อน ${stop.place.name} ขึ้น`}
                          disabled={idx === 0}
                          onClick={() => onMoveStop(idx, 'up')}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#E4DED3] text-[#1A1816] cursor-pointer hover:bg-[#F2EEE6] disabled:opacity-35 disabled:cursor-not-allowed"
                        >
                          <ArrowUp className="h-4 w-4" aria-hidden="true" />
                        </button>

                        <button
                          type="button"
                          aria-label={`เลื่อน ${stop.place.name} ลง`}
                          disabled={idx === summary.stops.length - 1}
                          onClick={() => onMoveStop(idx, 'down')}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#E4DED3] text-[#1A1816] cursor-pointer hover:bg-[#F2EEE6] disabled:opacity-35 disabled:cursor-not-allowed"
                        >
                          <ArrowDown className="h-4 w-4" aria-hidden="true" />
                        </button>

                        <button
                          type="button"
                          aria-label={`นำ ${stop.place.name} ออกจากแผน`}
                          onClick={() => onRemoveStop(stop.place.id)}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#E4DED3] text-[#5C5750] cursor-pointer hover:border-red-300 hover:bg-red-50 hover:text-red-700"
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ol>
          )}
        </div>

        {/* Right Sidebar: Add Remaining Stops */}
        <aside className="lg:col-span-4">
          <div className="rounded-xl border border-[#E4DED3] bg-[#F2EEE6] p-5">
            <h2 className="text-base font-semibold text-[#1A1816]">
              เพิ่มสถานที่เพิ่มเติม ({availablePlaces.length})
            </h2>
            <p className="mt-1 text-xs text-[#5C5750]">
              แตะเพื่อแทรกจุดหมายเข้าสู่ตารางเวลา 1 วันของคุณทันที
            </p>

            {availablePlaces.length === 0 ? (
              <p className="mt-5 rounded-lg border border-[#DED6C8] bg-[#FAF8F4] p-4 text-xs text-[#5C5750]">
                คุณเพิ่มครบทั้ง {allPlaces.length} จุดหมายในช่อแฮลงในแผนแล้ว
              </p>
            ) : (
              <div className="mt-4 space-y-2.5">
                {availablePlaces.map((place) => (
                  <div
                    key={place.id}
                    className="flex items-center justify-between gap-3 rounded-lg border border-[#DED6C8] bg-[#FAF8F4] p-3"
                  >
                    <div className="min-w-0">
                      <p className="text-[11px] font-medium text-[#A16207]">
                        {place.categoryLabel} · {place.durationMinutes} นาที
                      </p>
                      <button
                        type="button"
                        onClick={() => onSelectPlace(place.id)}
                        className="mt-0.5 block w-full truncate text-left text-sm font-medium text-[#1A1816] cursor-pointer hover:text-[#A16207]"
                      >
                        {place.name}
                      </button>
                    </div>
                    <button
                      type="button"
                      aria-label={`เพิ่ม ${place.name} ลงแผน`}
                      onClick={() => onAddStop(place.id)}
                      className="inline-flex h-9 shrink-0 items-center gap-1 rounded-md bg-[#1A1816] px-3 text-xs font-medium text-[#FAF8F4] cursor-pointer hover:bg-[#322E2A]"
                    >
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>เพิ่ม</span>
                    </button>
                  </div>
                ))}
              </div>
            )}

            <button
              type="button"
              onClick={onGoToPlaces}
              className="mt-5 inline-flex w-full items-center justify-center gap-1.5 rounded-md border border-[#D6CEBE] bg-[#FAF8F4] py-2.5 text-xs font-medium text-[#1A1816] cursor-pointer hover:bg-[#E4DED3]"
            >
              <span>กลับไปสำรวจสารบบสถานที่ทั้งหมด</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
};
