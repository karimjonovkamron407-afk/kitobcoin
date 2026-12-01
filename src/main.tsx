import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { NearbyMapPane } from './NearbyMapPane';
import { BookQuizModal, getQuizDoneMap } from './BookQuizModal';
import { MapPickerModal, type MapPickerOptions } from './MapPickerModal';
import { QuotaBanner } from './QuotaBanner';
import {
  UZ_REGIONS,
  UZ_DISTRICTS,
  cleanMahalla,
  fetchDistrictPlaces,
  formatLocationLine,
  geocodeAddress,
  getBestGeoPosition,
  getDistrictsForRegion,
  getLocationCoords,
  hasRealLocation,
  matchUzDistrict,
  matchUzRegion,
  normalizeOwnerLocation,
  reverseGeocodeCoords,
  searchMapPlaces,
} from './locationUtils';

declare global {
  interface Window {
    gm_authFailure?: () => void;
    openMapPicker?: (opts: MapPickerOptions) => void;
    __kcHelpers?: {
      UZ_REGIONS: string[];
      UZ_DISTRICTS: Record<string, string[]>;
      cleanMahalla: typeof cleanMahalla;
      fetchDistrictPlaces: typeof fetchDistrictPlaces;
      formatLocationLine: typeof formatLocationLine;
      hasRealLocation: typeof hasRealLocation;
      normalizeOwnerLocation: typeof normalizeOwnerLocation;
      geocodeAddress: typeof geocodeAddress;
      reverseGeocodeCoords: typeof reverseGeocodeCoords;
      getBestGeoPosition: typeof getBestGeoPosition;
      getDistrictsForRegion: typeof getDistrictsForRegion;
      getLocationCoords: typeof getLocationCoords;
      matchUzRegion: typeof matchUzRegion;
      matchUzDistrict: typeof matchUzDistrict;
      searchMapPlaces: typeof searchMapPlaces;
      getQuizDoneMap: typeof getQuizDoneMap;
    };
  }
}

window.gm_authFailure = () => {
  window.dispatchEvent(new CustomEvent('gmp-map-error'));
};

const origConsoleError = console.error.bind(console);
console.error = (...args: unknown[]) => {
  const joined = args.map((a) => String(a ?? '')).join(' ');
  if (
    joined.includes('OverQuotaMapError') ||
    joined.includes('QuotaExceededError')
  ) {
    window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
  } else if (
    joined.includes('RefererNotAllowedMapError') ||
    joined.includes('InvalidKeyMapError') ||
    joined.includes('ApiNotActivatedMapError') ||
    joined.includes('ApiProjectMapError') ||
    joined.includes('BillingNotEnabledMapError') ||
    joined.includes('MissingKeyMapError')
  ) {
    window.dispatchEvent(new CustomEvent('gmp-map-error'));
  }
  origConsoleError(...args);
};

window.__kcHelpers = {
  UZ_REGIONS,
  UZ_DISTRICTS,
  cleanMahalla,
  fetchDistrictPlaces,
  formatLocationLine,
  hasRealLocation,
  normalizeOwnerLocation,
  geocodeAddress,
  reverseGeocodeCoords,
  getBestGeoPosition,
  getDistrictsForRegion,
  getLocationCoords,
  matchUzRegion,
  matchUzDistrict,
  searchMapPlaces,
  getQuizDoneMap,
};
window.dispatchEvent(new CustomEvent('kc-helpers-ready'));

const quotaMount = document.getElementById('quotaBannerMount');
if (quotaMount) {
  createRoot(quotaMount).render(
    <StrictMode>
      <QuotaBanner />
    </StrictMode>
  );
}

const nearbyMount = document.getElementById('nearbyMapRoot');
if (nearbyMount) {
  createRoot(nearbyMount).render(
    <StrictMode>
      <NearbyMapPane />
    </StrictMode>
  );
}

const quizMount = document.getElementById('quizModalRoot');
if (quizMount) {
  createRoot(quizMount).render(
    <StrictMode>
      <BookQuizModal />
    </StrictMode>
  );
}

const pickerMount = document.getElementById('mapPickerRoot');
if (pickerMount) {
  createRoot(pickerMount).render(
    <StrictMode>
      <MapPickerModal />
    </StrictMode>
  );
}
