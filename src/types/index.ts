/**
 * Ward interface
 */
export interface Ward {
  code: string;
  name: string;
  constituency: string;
}

/**
 * Sub-County interface
 */
export interface SubCounty {
  code: string;
  name: string;
  county: string;
}

/**
 * Constituency interface
 */
export interface Constituency {
  code: string;
  name: string;
  county: string;
}

/**
 * County interface
 */
export interface County {
  code: string;
  name: string;
}

/**
 * Search result interface
 */
export interface SearchResult {
  county?: County;
  constituency?: Constituency;
  subCounty?: SubCounty;
  ward?: Ward;
}

/**
 * Statistics interface
 */
export interface Statistics {
  counties: number;
  constituencies: number;
  subCounties: number;
  wards: number;
  avgConstituenciesPerCounty: number;
  avgWardsPerConstituency: number;
}
