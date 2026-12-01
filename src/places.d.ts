declare module '../api/maps/uz-places-data.js' {
  export interface BuiltInDistrictPlaces {
    cities: string[];
    mahallas: string[];
    streets: string[];
    schools: string[];
  }

  export function toUzbekLatin(input: string): string;
  export function cleanPlaceLabel(raw: string): string;
  export function normPlaceKey(s: string): string;
  export function isOtherDistrictLabel(val: string, region?: string, district?: string): boolean;
  export function isJunkPlaceLabel(val: string, region?: string, district?: string): boolean;
  export function isValidCityLabel(val: string, region?: string, district?: string): boolean;
  export function belongsToArea(
    formattedAddress?: string,
    addressComponents?: Array<{ longText?: string; shortText?: string }> | null,
    region?: string,
    district?: string
  ): boolean;
  export function isValidMahallaLabel(val: string, region?: string, district?: string): boolean;
  export function isValidStreetLabel(val: string, region?: string, district?: string): boolean;
  export function isValidSchoolLabel(val: string, region?: string, district?: string): boolean;
  export function sortPlaceList(items: string[], numericFirst?: boolean): string[];
  export function getBuiltInDistrictPlaces(region: string, district: string): BuiltInDistrictPlaces;
}
