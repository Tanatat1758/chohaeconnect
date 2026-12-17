import { Place, PlaceCategory } from '../data/places';

export type SortOption = 'recommended' | 'distance' | 'rating';
export type RoutePresetId = 'classic' | 'foodie' | 'slow-nature';

export interface RoutePreset {
  id: RoutePresetId;
  title: string;
  subtitle: string;
  startTimeMinutes: number; // e.g. 7*60 + 30 = 450 (07:30)
  placeIds: string[];
}

export const ROUTE_PRESETS: RoutePreset[] = [
  {
    id: 'classic',
    title: 'เส้นทางครบเครื่องช่อแฮ',
    subtitle: 'สักการะพระธาตุ · น้ำเงี้ยว · เรือนไม้ · หม้อห้อม · ชมวิวดอยเล็ง',
    startTimeMinutes: 7 * 60 + 30,
    placeIds: [
      'wat-phra-that-cho-hae',
      'kad-chao-cho-hae',
      'baan-bua-hom-cafe',
      'kanom-jeen-pa-nee',
      'khum-mohom-mae-saengchan',
      'doi-leng-viewpoint',
    ],
  },
  {
    id: 'foodie',
    title: 'สายกินพื้นเมือง & คาเฟ่ไม้สัก',
    subtitle: 'ตะลุยของกิ๋นลำเมืองแป้ตั้งแต่กาดเช้าจรดคาเฟ่ริมน้ำ',
    startTimeMinutes: 7 * 60 + 30,
    placeIds: [
      'kad-chao-cho-hae',
      'wat-phra-that-cho-hae',
      'baan-bua-hom-cafe',
      'kanom-jeen-pa-nee',
      'huean-mai-sak-tea',
    ],
  },
  {
    id: 'slow-nature',
    title: 'สายธรรมชาติ & สโลว์ไลฟ์ป่าสัก',
    subtitle: 'รับแสงเช้าบนดอย · น้ำตกแม่แคม · จิบชา · ปิดท้ายพระอาทิตย์ตก',
    startTimeMinutes: 8 * 60,
    placeIds: [
      'wat-phra-that-cho-hae',
      'baan-bua-hom-cafe',
      'namtok-mae-khaem',
      'huean-mai-sak-tea',
      'doi-leng-viewpoint',
    ],
  },
];

export interface ScheduledStop {
  place: Place;
  startTime: string;
  endTime: string;
  travelMinutesFromPrev: number;
  distanceFromPrevKm: number;
}

export interface ItinerarySummary {
  stops: ScheduledStop[];
  totalDurationMinutes: number;
  totalTravelKm: number;
  budgetMinTotal: number;
  budgetMaxTotal: number;
  endTime: string;
}

export function formatMinutesToTime(totalMinutes: number): string {
  const normalized = ((totalMinutes % (24 * 60)) + 24 * 60) % (24 * 60);
  const hours = Math.floor(normalized / 60);
  const mins = normalized % 60;
  return `${String(hours).padStart(2, '0')}:${String(mins).padStart(2, '0')}`;
}

export function filterAndSortPlaces(
  places: Place[],
  options: {
    category: 'all' | PlaceCategory;
    query: string;
    sort: SortOption;
  }
): Place[] {
  const trimmed = options.query.trim().toLowerCase();

  const filtered = places.filter((place) => {
    const matchesCategory =
      options.category === 'all' || place.category === options.category;
    if (!matchesCategory) return false;
    if (!trimmed) return true;

    const haystack = [
      place.name,
      place.englishSubtitle,
      place.categoryLabel,
      place.zone,
      place.shortDesc,
      ...place.highlights.map((h) => `${h.title} ${h.detail}`),
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(trimmed);
  });

  return [...filtered].sort((a, b) => {
    if (options.sort === 'distance') {
      return a.distanceKm - b.distanceKm;
    }
    if (options.sort === 'rating') {
      return b.rating - a.rating || a.distanceKm - b.distanceKm;
    }
    // recommended
    const orderA = a.featuredOrder ?? 99;
    const orderB = b.featuredOrder ?? 99;
    if (orderA !== orderB) return orderA - orderB;
    return b.rating - a.rating;
  });
}

export function estimateSegmentDistanceKm(a: Place, b: Place): number {
  const dx = a.mapPos.x - b.mapPos.x;
  const dy = a.mapPos.y - b.mapPos.y;
  // Map scale: roughly 10 units ≈ 1.4 km along Cho Hae valley roads
  const raw = Math.sqrt(dx * dx + dy * dy) * 0.14;
  return Math.max(0.4, Math.round(raw * 10) / 10);
}

export function estimateTravelMinutes(distanceKm: number): number {
  // Scenic valley roads ~30 km/h average plus parking buffer
  return Math.max(5, Math.round((distanceKm / 30) * 60) + 4);
}

export function buildItinerarySummary(
  placeIds: string[],
  placesCatalog: Place[],
  startTimeMinutes = 7 * 60 + 30
): ItinerarySummary {
  const placeMap = new Map(placesCatalog.map((p) => [p.id, p]));
  const selectedPlaces = placeIds
    .map((id) => placeMap.get(id))
    .filter((p): p is Place => Boolean(p));

  let cursorMinutes = startTimeMinutes;
  let totalTravelKm = 0;
  let budgetMinTotal = 0;
  let budgetMaxTotal = 0;
  const stops: ScheduledStop[] = [];

  selectedPlaces.forEach((place, idx) => {
    let travelMinutesFromPrev = 0;
    let distanceFromPrevKm = 0;

    if (idx > 0) {
      const prev = selectedPlaces[idx - 1];
      distanceFromPrevKm = estimateSegmentDistanceKm(prev, place);
      travelMinutesFromPrev = estimateTravelMinutes(distanceFromPrevKm);
      cursorMinutes += travelMinutesFromPrev;
      totalTravelKm += distanceFromPrevKm;
    }

    const startTime = formatMinutesToTime(cursorMinutes);
    cursorMinutes += place.durationMinutes;
    const endTime = formatMinutesToTime(cursorMinutes);

    budgetMinTotal += place.budgetMin;
    budgetMaxTotal += place.budgetMax;

    stops.push({
      place,
      startTime,
      endTime,
      travelMinutesFromPrev,
      distanceFromPrevKm,
    });
  });

  const totalDurationMinutes =
    selectedPlaces.length > 0 ? cursorMinutes - startTimeMinutes : 0;

  return {
    stops,
    totalDurationMinutes,
    totalTravelKm: Math.round(totalTravelKm * 10) / 10,
    budgetMinTotal,
    budgetMaxTotal,
    endTime: formatMinutesToTime(cursorMinutes),
  };
}

export function addPlaceToPlan(currentIds: string[], placeId: string): string[] {
  if (currentIds.includes(placeId)) return currentIds;
  return [...currentIds, placeId];
}

export function removePlaceFromPlan(currentIds: string[], placeId: string): string[] {
  return currentIds.filter((id) => id !== placeId);
}

export function movePlaceInPlan(
  currentIds: string[],
  index: number,
  direction: 'up' | 'down'
): string[] {
  const targetIndex = direction === 'up' ? index - 1 : index + 1;
  if (index < 0 || index >= currentIds.length) return currentIds;
  if (targetIndex < 0 || targetIndex >= currentIds.length) return currentIds;

  const next = [...currentIds];
  const [item] = next.splice(index, 1);
  next.splice(targetIndex, 0, item);
  return next;
}
