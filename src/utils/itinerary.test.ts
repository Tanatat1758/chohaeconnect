import test from 'node:test';
import assert from 'node:assert/strict';
import { PLACES } from '../data/places';
import {
  addPlaceToPlan,
  buildItinerarySummary,
  filterAndSortPlaces,
  formatMinutesToTime,
  movePlaceInPlan,
  removePlaceFromPlan,
  ROUTE_PRESETS,
} from './itinerary';

test('formatMinutesToTime formats 24h strings cleanly', () => {
  assert.equal(formatMinutesToTime(7 * 60 + 30), '07:30');
  assert.equal(formatMinutesToTime(18 * 60 + 5), '18:05');
  assert.equal(formatMinutesToTime(24 * 60 + 15), '00:15');
});

test('filterAndSortPlaces filters by category and Thai search query', () => {
  const foodOnly = filterAndSortPlaces(PLACES, {
    category: 'food',
    query: '',
    sort: 'recommended',
  });
  assert.equal(foodOnly.length, 2);
  assert.ok(foodOnly.every((p) => p.category === 'food'));

  const searchNamNgiao = filterAndSortPlaces(PLACES, {
    category: 'all',
    query: 'น้ำเงี้ยว',
    sort: 'recommended',
  });
  assert.equal(searchNamNgiao.length, 1);
  assert.equal(searchNamNgiao[0].id, 'kanom-jeen-pa-nee');
});

test('filterAndSortPlaces sorts by distance ascending', () => {
  const byDist = filterAndSortPlaces(PLACES, {
    category: 'all',
    query: '',
    sort: 'distance',
  });
  assert.equal(byDist[0].id, 'wat-phra-that-cho-hae');
  for (let i = 1; i < byDist.length; i++) {
    assert.ok(byDist[i].distanceKm >= byDist[i - 1].distanceKm);
  }
});

test('add, remove, and reorder stops maintain unique valid order', () => {
  let plan = ['wat-phra-that-cho-hae', 'kanom-jeen-pa-nee'];
  // Adding duplicate should be a no-op
  plan = addPlaceToPlan(plan, 'wat-phra-that-cho-hae');
  assert.deepEqual(plan, ['wat-phra-that-cho-hae', 'kanom-jeen-pa-nee']);

  // Adding new item appends
  plan = addPlaceToPlan(plan, 'baan-bua-hom-cafe');
  assert.deepEqual(plan, [
    'wat-phra-that-cho-hae',
    'kanom-jeen-pa-nee',
    'baan-bua-hom-cafe',
  ]);

  // Moving index 2 up puts baan-bua-hom-cafe at index 1
  plan = movePlaceInPlan(plan, 2, 'up');
  assert.deepEqual(plan, [
    'wat-phra-that-cho-hae',
    'baan-bua-hom-cafe',
    'kanom-jeen-pa-nee',
  ]);

  // Out-of-bounds move returns same order
  const unchanged = movePlaceInPlan(plan, 0, 'up');
  assert.deepEqual(unchanged, plan);

  // Removing works
  plan = removePlaceFromPlan(plan, 'baan-bua-hom-cafe');
  assert.deepEqual(plan, ['wat-phra-that-cho-hae', 'kanom-jeen-pa-nee']);
});

test('buildItinerarySummary calculates stop times, travel distance, and budget totals', () => {
  const classic = ROUTE_PRESETS[0];
  const summary = buildItinerarySummary(
    classic.placeIds,
    PLACES,
    classic.startTimeMinutes
  );

  assert.equal(summary.stops.length, classic.placeIds.length);
  assert.equal(summary.stops[0].startTime, '07:30');
  assert.equal(summary.stops[0].travelMinutesFromPrev, 0);
  assert.ok(summary.totalDurationMinutes > 300);
  assert.ok(summary.totalTravelKm > 0);
  assert.ok(summary.budgetMaxTotal >= summary.budgetMinTotal);
});
