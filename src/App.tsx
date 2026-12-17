import React, { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header, PageRoute } from './components/Header';
import { HomeView } from './components/HomeView';
import { ItineraryView } from './components/ItineraryView';
import { PlaceDetailView } from './components/PlaceDetailView';
import { PlacesView } from './components/PlacesView';
import { SplashCurtain } from './components/SplashCurtain';
import { PLACES, PlaceCategory } from './data/places';
import {
  addPlaceToPlan,
  movePlaceInPlan,
  removePlaceFromPlan,
  ROUTE_PRESETS,
  RoutePresetId,
  SortOption,
} from './utils/itinerary';

const STORAGE_KEYS = {
  planIds: 'chohae_connect_plan_ids_v1',
  startTime: 'chohae_connect_start_time_v1',
  savedIds: 'chohae_connect_saved_ids_v1',
  stampedIds: 'chohae_connect_stamped_ids_v1',
};

function readStoredArray(key: string, fallback: string[]): string[] {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((v) => typeof v === 'string') : fallback;
  } catch {
    return fallback;
  }
}

function readStoredNumber(key: string, fallback: number): number {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = Number(raw);
    return Number.isFinite(parsed) ? parsed : fallback;
  } catch {
    return fallback;
  }
}

function shouldSkipSplashOnBoot(): boolean {
  if (typeof window === 'undefined') return true;
  const params = new URLSearchParams(window.location.search);
  if (params.get('autostart') === '1') return true;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return true;
  return false;
}

export default function App() {
  const [showSplash, setShowSplash] = useState<boolean>(() => !shouldSkipSplashOnBoot());
  const [currentPage, setCurrentPage] = useState<PageRoute>('home');
  const [selectedPlaceId, setSelectedPlaceId] = useState<string>(PLACES[0].id);

  // Places Directory Filter State
  const [categoryFilter, setCategoryFilter] = useState<'all' | PlaceCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('recommended');
  const [onlySaved, setOnlySaved] = useState(false);

  // Persistent User State
  const [planIds, setPlanIds] = useState<string[]>(() =>
    readStoredArray(STORAGE_KEYS.planIds, ROUTE_PRESETS[0].placeIds)
  );
  const [startTimeMinutes, setStartTimeMinutes] = useState<number>(() =>
    readStoredNumber(STORAGE_KEYS.startTime, ROUTE_PRESETS[0].startTimeMinutes)
  );
  const [savedIds, setSavedIds] = useState<string[]>(() =>
    readStoredArray(STORAGE_KEYS.savedIds, ['wat-phra-that-cho-hae', 'kanom-jeen-pa-nee'])
  );
  const [stampedIds, setStampedIds] = useState<string[]>(() =>
    readStoredArray(STORAGE_KEYS.stampedIds, [])
  );

  // Scroll Progress Bar
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.planIds, JSON.stringify(planIds));
    } catch {
      // ignore storage quota failures
    }
  }, [planIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.startTime, String(startTimeMinutes));
    } catch {
      // ignore
    }
  }, [startTimeMinutes]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.savedIds, JSON.stringify(savedIds));
    } catch {
      // ignore
    }
  }, [savedIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.stampedIds, JSON.stringify(stampedIds));
    } catch {
      // ignore
    }
  }, [stampedIds]);

  useEffect(() => {
    const onScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setScrollProgress(0);
      } else {
        setScrollProgress(Math.min(1, Math.max(0, window.scrollY / docHeight)));
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [currentPage]);

  const navigateTo = useCallback((page: PageRoute) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSelectPlace = useCallback((placeId: string) => {
    setSelectedPlaceId(placeId);
    setCurrentPage('detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleGoToPlaces = useCallback((cat: 'all' | PlaceCategory = 'all') => {
    setCategoryFilter(cat);
    setOnlySaved(false);
    setCurrentPage('places');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenSavedPlaces = useCallback(() => {
    setCategoryFilter('all');
    setOnlySaved(true);
    setCurrentPage('places');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleTogglePlan = useCallback((placeId: string) => {
    setPlanIds((prev) =>
      prev.includes(placeId)
        ? removePlaceFromPlan(prev, placeId)
        : addPlaceToPlan(prev, placeId)
    );
  }, []);

  const handleAddStop = useCallback((placeId: string) => {
    setPlanIds((prev) => addPlaceToPlan(prev, placeId));
  }, []);

  const handleRemoveStop = useCallback((placeId: string) => {
    setPlanIds((prev) => removePlaceFromPlan(prev, placeId));
  }, []);

  const handleMoveStop = useCallback((index: number, direction: 'up' | 'down') => {
    setPlanIds((prev) => movePlaceInPlan(prev, index, direction));
  }, []);

  const handleApplyPreset = useCallback((presetId: RoutePresetId) => {
    const preset = ROUTE_PRESETS.find((p) => p.id === presetId);
    if (!preset) return;
    setPlanIds(preset.placeIds);
    setStartTimeMinutes(preset.startTimeMinutes);
  }, []);

  const handleResetDefault = useCallback(() => {
    setPlanIds(ROUTE_PRESETS[0].placeIds);
    setStartTimeMinutes(ROUTE_PRESETS[0].startTimeMinutes);
  }, []);

  const handleToggleSave = useCallback((placeId: string) => {
    setSavedIds((prev) =>
      prev.includes(placeId)
        ? prev.filter((id) => id !== placeId)
        : [...prev, placeId]
    );
  }, []);

  const handleToggleStamp = useCallback((placeId: string) => {
    setStampedIds((prev) =>
      prev.includes(placeId)
        ? prev.filter((id) => id !== placeId)
        : [...prev, placeId]
    );
  }, []);

  const selectedPlace =
    PLACES.find((p) => p.id === selectedPlaceId) ?? PLACES[0];

  return (
    <div
      data-page={currentPage}
      className="min-h-screen flex flex-col bg-[#FAF8F4] text-[#1A1816]"
    >
      <SplashCurtain
        visible={showSplash}
        onFinish={() => setShowSplash(false)}
      />

      <Header
        currentPage={currentPage}
        onNavigate={navigateTo}
        planCount={planIds.length}
        savedCount={savedIds.length}
        onOpenSavedPlaces={handleOpenSavedPlaces}
        scrollProgress={scrollProgress}
      />

      <main className="flex-1">
        {currentPage === 'home' && (
          <HomeView
            places={PLACES}
            planIds={planIds}
            savedIds={savedIds}
            onSelectPlace={handleSelectPlace}
            onGoToPlaces={handleGoToPlaces}
            onGoToItinerary={() => navigateTo('itinerary')}
            onTogglePlan={handleTogglePlan}
            onToggleSave={handleToggleSave}
          />
        )}

        {currentPage === 'places' && (
          <PlacesView
            places={PLACES}
            selectedCategory={categoryFilter}
            onCategoryChange={setCategoryFilter}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            sortBy={sortBy}
            onSortChange={setSortBy}
            onlySaved={onlySaved}
            onToggleOnlySaved={() => setOnlySaved((prev) => !prev)}
            savedIds={savedIds}
            planIds={planIds}
            onSelectPlace={handleSelectPlace}
            onToggleSave={handleToggleSave}
            onTogglePlan={handleTogglePlan}
          />
        )}

        {currentPage === 'detail' && (
          <PlaceDetailView
            place={selectedPlace}
            allPlaces={PLACES}
            isInPlan={planIds.includes(selectedPlace.id)}
            isSaved={savedIds.includes(selectedPlace.id)}
            isStamped={stampedIds.includes(selectedPlace.id)}
            onTogglePlan={handleTogglePlan}
            onToggleSave={handleToggleSave}
            onToggleStamp={handleToggleStamp}
            onSelectPlace={handleSelectPlace}
            onBackToPlaces={() => navigateTo('places')}
            onGoToItinerary={() => navigateTo('itinerary')}
          />
        )}

        {currentPage === 'itinerary' && (
          <ItineraryView
            allPlaces={PLACES}
            planIds={planIds}
            startTimeMinutes={startTimeMinutes}
            stampedIds={stampedIds}
            onApplyPreset={handleApplyPreset}
            onChangeStartTime={setStartTimeMinutes}
            onMoveStop={handleMoveStop}
            onRemoveStop={handleRemoveStop}
            onAddStop={handleAddStop}
            onResetDefault={handleResetDefault}
            onSelectPlace={handleSelectPlace}
            onGoToPlaces={() => handleGoToPlaces('all')}
            onToggleStamp={handleToggleStamp}
          />
        )}
      </main>

      <Footer
        onNavigate={navigateTo}
        onReplaySplash={() => setShowSplash(true)}
      />
    </div>
  );
}
