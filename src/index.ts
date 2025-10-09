/**
 * OSM Kenya Boundaries
 * Complete administrative boundaries for Kenya
 * @packageDocumentation
 */

import { counties } from "./data/counties";
import { constituencies } from "./data/constituencies";
import { wards } from "./data/wards";
import { subCounties } from "./data/sub-counties";

import type {
  County,
  Constituency,
  SubCounty,
  Ward,
  SearchResult,
  Statistics,
} from "./types";

export type { County, Constituency, SubCounty, Ward, SearchResult, Statistics };

export { counties, constituencies, subCounties, wards };

/**
 * Get all counties in Kenya
 * @returns Array of all 47 counties
 * @example
 * ```typescript
 * const allCounties = getCounties();
 * console.log(allCounties.length); // 47
 * ```
 */
export function getCounties(): County[] {
  return counties;
}

/**
 * Get county by its code
 * @param code - County code (e.g., "047" for Nairobi)
 * @returns County object or undefined
 * @example
 * ```typescript
 * const nairobi = getCountyByCode("047");
 * console.log(nairobi?.name); // "Nairobi"
 * ```
 */
export function getCountyByCode(code: string): County | undefined {
  return counties.find((c) => c.code === code);
}

/**
 * Get county by name (case-insensitive)
 * @param name - County name
 * @returns County object or undefined
 * @example
 * ```typescript
 * const mombasa = getCountyByName('Mombasa');
 * const kisumu = getCountyByName('KISUMU'); // Case insensitive
 * ```
 */
export function getCountyByName(name: string): County | undefined {
  const normalized = name.toLowerCase().trim();
  return counties.find((c) => c.name.toLowerCase() === normalized);
}

/**
 * Get all constituencies across Kenya
 * @returns Array of all constituencies
 * @example
 * ```typescript
 * const allConstituencies = getAllConstituencies();
 * console.log(allConstituencies.length); // 290+
 * ```
 */
export function getAllConstituencies(): Array<Constituency> {
  return constituencies;
}

/**
 * Get constituencies by county name
 * @param countyName - Name of the county
 * @returns Array of constituencies in that county
 * @example
 * ```typescript
 * const nairobiConstituencies = getConstituenciesByCounty('Nairobi');
 * ```
 */
export function getConstituenciesByCounty(
  countyName: string,
): Array<Constituency> {
  const normalized = countyName.toLowerCase().trim();
  return constituencies.filter((c) => c.county.toLowerCase() === normalized);
}

/**
 * Get constituency by name (case-insensitive)
 * @param name - Constituency name
 * @returns Constituency object or undefined
 * @example
 * ```typescript
 * const westlands = getConstituencyByName('Westlands');
 * console.log(westlands?.county); // "Nairobi"
 * ```
 */
export function getConstituencyByName(name: string): Constituency | undefined {
  const normalized = name.toLowerCase().trim();
  return constituencies.find((c) => c.name.toLowerCase() === normalized);
}

/**
 * Get constituency by code
 * @param code - Constituency code
 * @returns Constituency object or undefined
 * @example
 * ```typescript
 * const constituency = getConstituencyByCode("274");
 * console.log(constituency?.name); // "Westlands"
 * ```
 */
export function getConstituencyByCode(code: string): Constituency | undefined {
  return constituencies.find((c) => c.code === code);
}

/**
 * Get all sub-counties
 * @returns Array of all sub-counties
 * @example
 * ```typescript
 * const allSubCounties = getAllSubCounties();
 * ```
 */
export function getAllSubCounties(): Array<SubCounty> {
  return subCounties;
}

/**
 * Get sub-counties by county name
 * @param countyName - Name of the county
 * @returns Array of sub-counties
 * @example
 * ```typescript
 * const nairobiSubCounties = getSubCountiesByCounty('Nairobi');
 * ```
 */
export function getSubCountiesByCounty(countyName: string): Array<SubCounty> {
  const normalized = countyName.toLowerCase().trim();
  return subCounties.filter((sc) => sc.county.toLowerCase() === normalized);
}

/**
 * Get sub-county by name (case-insensitive)
 * @param name - Sub-county name
 * @returns SubCounty object or undefined
 * @example
 * ```typescript
 * const subCounty = getSubCountyByName('Westlands');
 * ```
 */
export function getSubCountyByName(name: string): SubCounty | undefined {
  const normalized = name.toLowerCase().trim();
  return subCounties.find((sc) => sc.name.toLowerCase() === normalized);
}

/**
 * Get sub-county by code
 * @param code - Sub-county code
 * @returns SubCounty object or undefined
 * @example
 * ```typescript
 * const subCounty = getSubCountyByCode("307");
 * ```
 */
export function getSubCountyByCode(code: string): SubCounty | undefined {
  return subCounties.find((sc) => sc.code === code);
}

/**
 * Get all wards across Kenya
 * @returns Array of all wards
 * @example
 * ```typescript
 * const allWards = getAllWards();
 * console.log(allWards.length); // 1450+
 * ```
 */
export function getAllWards(): Array<Ward> {
  return wards;
}

/**
 * Get wards by constituency name
 * @param constituencyName - Name of the constituency
 * @returns Array of wards
 * @example
 * ```typescript
 * const westlandsWards = getWardsByConstituency('Westlands');
 * console.log(westlandsWards); // Array of Ward objects
 * ```
 */
export function getWardsByConstituency(constituencyName: string): Array<Ward> {
  const normalized = constituencyName.toLowerCase().trim();
  return wards.filter((w) => w.constituency.toLowerCase() === normalized);
}

/**
 * Get wards by name (case-insensitive)
 * Multiple wards may have the same name in different constituencies
 * @param name - Ward name
 * @returns Array of matching wards
 * @example
 * ```typescript
 * const centralWards = getWardsByName('Central');
 * ```
 */
export function getWardsByName(name: string): Array<Ward> {
  const normalized = name.toLowerCase().trim();
  return wards.filter((w) => w.name.toLowerCase() === normalized);
}

/**
 * Get ward by code
 * @param code - Ward code
 * @returns Ward object or undefined
 * @example
 * ```typescript
 * const ward = getWardByCode("1366");
 * console.log(ward?.name); // "Kitisuru"
 * ```
 */
export function getWardByCode(code: string): Ward | undefined {
  return wards.find((w) => w.code === code);
}

/**
 * Search across all administrative levels
 * @param query - Search query
 * @returns Array of matching results
 * @example
 * ```typescript
 * const results = search('Nairobi');
 * // Returns matches from counties, constituencies, sub-counties, and wards
 * ```
 */
export function search(query: string): Array<SearchResult> {
  if (!query || query.trim() === "") {
    return [];
  }

  const normalized = query.toLowerCase().trim();
  const results: Array<SearchResult> = [];

  counties.forEach((county) => {
    if (
      county.name.toLowerCase().includes(normalized) ||
      county.code.includes(normalized)
    ) {
      results.push({ county });
    }
  });

  constituencies.forEach((constituency) => {
    if (
      constituency.name.toLowerCase().includes(normalized) ||
      constituency.code.includes(normalized)
    ) {
      const county = getCountyByName(constituency.county);
      results.push({ county, constituency });
    }
  });

  subCounties.forEach((subCounty) => {
    if (
      subCounty.name.toLowerCase().includes(normalized) ||
      subCounty.code.includes(normalized)
    ) {
      const county = getCountyByName(subCounty.county);
      results.push({ county, subCounty });
    }
  });

  wards.forEach((ward) => {
    if (
      ward.name.toLowerCase().includes(normalized) ||
      ward.code.includes(normalized)
    ) {
      const constituency = getConstituencyByName(ward.constituency);
      const county = constituency
        ? getCountyByName(constituency.county)
        : undefined;
      results.push({ county, constituency, ward });
    }
  });

  return results;
}

/**
 * Search specifically in counties
 * @param query - Search query
 * @returns Array of matching counties
 */
export function searchCounties(query: string): County[] {
  if (!query || query.trim() === "") {
    return [];
  }

  const normalized = query.toLowerCase().trim();
  return counties.filter(
    (c) =>
      c.name.toLowerCase().includes(normalized) || c.code.includes(normalized),
  );
}

/**
 * Search specifically in constituencies
 * @param query - Search query
 * @returns Array of matching constituencies
 */
export function searchConstituencies(query: string): Constituency[] {
  if (!query || query.trim() === "") {
    return [];
  }

  const normalized = query.toLowerCase().trim();
  return constituencies.filter(
    (c) =>
      c.name.toLowerCase().includes(normalized) ||
      c.code.includes(normalized) ||
      c.county.toLowerCase().includes(normalized),
  );
}

/**
 * Get statistics about Kenya's administrative divisions
 * @returns Object containing counts and averages
 * @example
 * ```typescript
 * const stats = getStatistics();
 * console.log(stats.counties); // 47
 * ```
 */
export function getStatistics(): Statistics {
  const countiesCount = counties.length;
  const constituenciesCount = constituencies.length;
  const subCountiesCount = subCounties.length;
  const wardsCount = wards.length;

  return {
    counties: countiesCount,
    constituencies: constituenciesCount,
    subCounties: subCountiesCount,
    wards: wardsCount,
    avgConstituenciesPerCounty: Number(
      (constituenciesCount / countiesCount).toFixed(2),
    ),
    avgWardsPerConstituency: Number(
      (wardsCount / constituenciesCount).toFixed(2),
    ),
  };
}

/**
 * Get detailed statistics for a specific county
 * @param countyName - Name of the county
 * @returns Statistics for that county or undefined
 */
export function getCountyStatistics(countyName: string):
  | {
      county: County;
      constituencies: number;
      subCounties: number;
      wards: number;
    }
  | undefined {
  const county = getCountyByName(countyName);
  if (!county) return undefined;

  const countyConstituencies = getConstituenciesByCounty(countyName);
  const countySubCounties = getSubCountiesByCounty(countyName);

  let totalWards = 0;
  countyConstituencies.forEach((constituency) => {
    totalWards += getWardsByConstituency(constituency.name).length;
  });

  return {
    county,
    constituencies: countyConstituencies.length,
    subCounties: countySubCounties.length,
    wards: totalWards,
  };
}

/**
 * Validate if a location exists in the hierarchy
 * @param options - Location options
 * @returns True if location exists
 * @example
 * ```typescript
 * const isValid = validateLocation({
 *   county: 'Nairobi',
 *   constituency: 'Westlands',
 *   ward: 'Kitisuru'
 * });
 * console.log(isValid); // true
 * ```
 */
export function validateLocation(options: {
  county?: string;
  constituency?: string;
  subCounty?: string;
  ward?: string;
}): boolean {
  const { county, constituency, subCounty, ward } = options;

  if (!county && !constituency && !subCounty && !ward) {
    return true;
  }

  if (county) {
    const countyData = getCountyByName(county);
    if (!countyData) return false;

    if (constituency) {
      const constituencyData = getConstituencyByName(constituency);
      if (!constituencyData) return false;

      if (constituencyData.county.toLowerCase() !== county.toLowerCase()) {
        return false;
      }

      if (ward) {
        const wardMatches = getWardsByName(ward);
        const matchingWard = wardMatches.find(
          (w) => w.constituency.toLowerCase() === constituency.toLowerCase(),
        );
        if (!matchingWard) return false;
      }
    }

    if (subCounty) {
      const subCountyData = getSubCountyByName(subCounty);
      if (!subCountyData) return false;

      if (subCountyData.county.toLowerCase() !== county.toLowerCase()) {
        return false;
      }
    }
  }

  if (constituency && !county) {
    const constituencyData = getConstituencyByName(constituency);
    if (!constituencyData) return false;

    if (ward) {
      const wardMatches = getWardsByName(ward);
      const matchingWard = wardMatches.find(
        (w) => w.constituency.toLowerCase() === constituency.toLowerCase(),
      );
      if (!matchingWard) return false;
    }
  }

  return true;
}

/**
 * Check if a county code is valid
 * @param code - County code to validate
 * @returns True if valid
 */
export function isValidCountyCode(code: string): boolean {
  return getCountyByCode(code) !== undefined;
}

/**
 * Check if a constituency code is valid
 * @param code - Constituency code to validate
 * @returns True if valid
 */
export function isValidConstituencyCode(code: string): boolean {
  return getConstituencyByCode(code) !== undefined;
}

/**
 * Check if a ward code is valid
 * @param code - Ward code to validate
 * @returns True if valid
 */
export function isValidWardCode(code: string): boolean {
  return getWardByCode(code) !== undefined;
}

/**
 * Get complete hierarchy for a ward
 * @param wardCode - Ward code
 * @returns Complete hierarchy (county, constituency, ward) or undefined
 */
export function getWardHierarchy(wardCode: string):
  | {
      ward: Ward;
      constituency: Constituency;
      county: County;
    }
  | undefined {
  const ward = getWardByCode(wardCode);
  if (!ward) return undefined;

  const constituency = getConstituencyByName(ward.constituency);
  if (!constituency) return undefined;

  const county = getCountyByName(constituency.county);
  if (!county) return undefined;

  return { ward, constituency, county };
}

/**
 * Get all wards in a county (across all constituencies)
 * @param countyName - Name of the county
 * @returns Array of all wards in that county
 */
export function getAllWardsInCounty(countyName: string): Ward[] {
  const constituenciesInCounty = getConstituenciesByCounty(countyName);
  const allWards: Ward[] = [];

  constituenciesInCounty.forEach((constituency) => {
    const constituencyWards = getWardsByConstituency(constituency.name);
    allWards.push(...constituencyWards);
  });

  return allWards;
}

export default {
  getCounties,
  getCountyByCode,
  getCountyByName,

  getAllConstituencies,
  getConstituenciesByCounty,
  getConstituencyByName,
  getConstituencyByCode,

  getAllSubCounties,
  getSubCountiesByCounty,
  getSubCountyByName,
  getSubCountyByCode,

  getAllWards,
  getWardsByConstituency,
  getWardsByName,
  getWardByCode,

  search,
  searchCounties,
  searchConstituencies,

  getStatistics,
  getCountyStatistics,

  validateLocation,
  isValidCountyCode,
  isValidConstituencyCode,
  isValidWardCode,

  getWardHierarchy,
  getAllWardsInCounty,
};
