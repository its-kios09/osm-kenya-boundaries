import {
  counties,
  constituencies,
  subCounties,
  wards,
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
} from "../src/index";

describe("Data Arrays", () => {
  describe("counties", () => {
    test("should exist and be an array", () => {
      expect(Array.isArray(counties)).toBe(true);
    });

    test("should have exactly 47 counties", () => {
      expect(counties.length).toBe(47);
    });

    test("each county should have required properties", () => {
      counties.forEach((county) => {
        expect(county).toHaveProperty("code");
        expect(county).toHaveProperty("name");
        expect(typeof county.code).toBe("string");
        expect(typeof county.name).toBe("string");
      });
    });

    test("should have Nairobi as county code 047", () => {
      const nairobi = counties.find((c) => c.code === "047");
      expect(nairobi).toBeDefined();
      expect(nairobi?.name).toBe("Nairobi");
    });
  });

  describe("constituencies", () => {
    test("should exist and be an array", () => {
      expect(Array.isArray(constituencies)).toBe(true);
    });

    test("should have more than 250 constituencies", () => {
      expect(constituencies.length).toBeGreaterThan(250);
    });

    test("each constituency should have required properties", () => {
      constituencies.forEach((constituency) => {
        expect(constituency).toHaveProperty("code");
        expect(constituency).toHaveProperty("name");
        expect(constituency).toHaveProperty("county");
      });
    });
  });

  describe("subCounties", () => {
    test("should exist and be an array", () => {
      expect(Array.isArray(subCounties)).toBe(true);
    });

    test("should have data", () => {
      expect(subCounties.length).toBeGreaterThan(0);
    });

    test("each sub-county should have required properties", () => {
      subCounties.forEach((subCounty) => {
        expect(subCounty).toHaveProperty("code");
        expect(subCounty).toHaveProperty("name");
        expect(subCounty).toHaveProperty("county");
      });
    });
  });

  describe("wards", () => {
    test("should exist and be an array", () => {
      expect(Array.isArray(wards)).toBe(true);
    });

    test("should have more than 1000 wards", () => {
      expect(wards.length).toBeGreaterThan(1000);
    });

    test("each ward should have required properties", () => {
      wards.forEach((ward) => {
        expect(ward).toHaveProperty("code");
        expect(ward).toHaveProperty("name");
        expect(ward).toHaveProperty("constituency");
      });
    });
  });
});
describe("County Functions", () => {
  describe("getCounties", () => {
    test("should return all 47 counties", () => {
      const result = getCounties();
      expect(result).toHaveLength(47);
    });

    test("should return the same reference as the counties array", () => {
      expect(getCounties()).toBe(counties);
    });
  });

  describe("getCountyByCode", () => {
    test("should return Nairobi for code 047", () => {
      const result = getCountyByCode("047");
      expect(result).toBeDefined();
      expect(result?.name).toBe("Nairobi");
      expect(result?.code).toBe("047");
    });

    test("should return Mombasa for code 001", () => {
      const result = getCountyByCode("001");
      expect(result).toBeDefined();
      expect(result?.name).toBe("Mombasa");
    });

    test("should return undefined for invalid code", () => {
      expect(getCountyByCode("999")).toBeUndefined();
      expect(getCountyByCode("ABC")).toBeUndefined();
    });

    test("should return undefined for empty string", () => {
      expect(getCountyByCode("")).toBeUndefined();
    });
  });

  describe("getCountyByName", () => {
    test("should find Nairobi", () => {
      const result = getCountyByName("Nairobi");
      expect(result).toBeDefined();
      expect(result?.code).toBe("047");
    });

    test("should be case-insensitive", () => {
      expect(getCountyByName("Nairobi")).toEqual(getCountyByName("NAIROBI"));
      expect(getCountyByName("nairobi")).toEqual(getCountyByName("NaIrObI"));
    });

    test("should handle leading and trailing whitespace", () => {
      const result = getCountyByName("  Nairobi  ");
      expect(result).toBeDefined();
      expect(result?.name).toBe("Nairobi");
    });

    test("should return undefined for non-existent county", () => {
      expect(getCountyByName("InvalidCounty")).toBeUndefined();
    });

    test("should return undefined for empty string", () => {
      expect(getCountyByName("")).toBeUndefined();
      expect(getCountyByName("   ")).toBeUndefined();
    });

    test("should find all 47 counties by name", () => {
      counties.forEach((county) => {
        const result = getCountyByName(county.name);
        expect(result).toBeDefined();
        expect(result?.code).toBe(county.code);
      });
    });
  });
});

describe("Constituency Functions", () => {
  describe("getAllConstituencies", () => {
    test("should return all constituencies", () => {
      const result = getAllConstituencies();
      expect(result.length).toBeGreaterThan(250);
    });

    test("should return the same reference as the constituencies array", () => {
      expect(getAllConstituencies()).toBe(constituencies);
    });
  });

  describe("getConstituenciesByCounty", () => {
    test("should return constituencies for Nairobi", () => {
      const result = getConstituenciesByCounty("Nairobi");
      expect(result.length).toBeGreaterThan(0);
      expect(result.every((c) => c.county === "Nairobi")).toBe(true);
    });

    test("should be case-insensitive", () => {
      const result1 = getConstituenciesByCounty("Nairobi");
      const result2 = getConstituenciesByCounty("NAIROBI");
      expect(result1.length).toBe(result2.length);
    });

    test("should return empty array for invalid county", () => {
      expect(getConstituenciesByCounty("InvalidCounty")).toEqual([]);
    });

    test("should handle whitespace", () => {
      const result = getConstituenciesByCounty("  Nairobi  ");
      expect(result.length).toBeGreaterThan(0);
    });

    test("should find Westlands in Nairobi constituencies", () => {
      const result = getConstituenciesByCounty("Nairobi");
      expect(result.some((c) => c.name === "Westlands")).toBe(true);
    });
  });

  describe("getConstituencyByName", () => {
    test("should find Westlands", () => {
      const result = getConstituencyByName("Westlands");
      expect(result).toBeDefined();
      expect(result?.county).toBe("Nairobi");
    });

    test("should be case-insensitive", () => {
      expect(getConstituencyByName("Westlands")).toEqual(
        getConstituencyByName("WESTLANDS"),
      );
    });

    test("should return undefined for invalid constituency", () => {
      expect(getConstituencyByName("InvalidConstituency")).toBeUndefined();
    });

    test("should handle whitespace", () => {
      const result = getConstituencyByName("  Westlands  ");
      expect(result).toBeDefined();
    });
  });

  describe("getConstituencyByCode", () => {
    test("should find constituency by code", () => {
      const result = getConstituencyByCode("274");
      expect(result).toBeDefined();
      expect(result?.name).toBe("Westlands");
    });

    test("should return undefined for invalid code", () => {
      expect(getConstituencyByCode("9999")).toBeUndefined();
    });
  });
});

// ============================================
// SUB-COUNTY FUNCTION TESTS
// ============================================

describe("Sub-County Functions", () => {
  describe("getAllSubCounties", () => {
    test("should return all sub-counties", () => {
      const result = getAllSubCounties();
      expect(result.length).toBeGreaterThan(0);
    });
  });

  describe("getSubCountiesByCounty", () => {
    test("should return sub-counties for a valid county", () => {
      const result = getSubCountiesByCounty("Nairobi");
      expect(Array.isArray(result)).toBe(true);
    });

    test("should be case-insensitive", () => {
      const result1 = getSubCountiesByCounty("Nairobi");
      const result2 = getSubCountiesByCounty("NAIROBI");
      expect(result1.length).toBe(result2.length);
    });

    test("should return empty array for invalid county", () => {
      expect(getSubCountiesByCounty("InvalidCounty")).toEqual([]);
    });
  });

  describe("getSubCountyByName", () => {
    test("should find sub-county by name", () => {
      const firstSubCounty = subCounties[0];
      const result = getSubCountyByName(firstSubCounty.name);
      expect(result).toBeDefined();
    });

    test("should be case-insensitive", () => {
      const firstSubCounty = subCounties[0];
      const result1 = getSubCountyByName(firstSubCounty.name);
      const result2 = getSubCountyByName(firstSubCounty.name.toUpperCase());
      expect(result1).toEqual(result2);
    });
  });

  describe("getSubCountyByCode", () => {
    test("should find sub-county by code", () => {
      const firstSubCounty = subCounties[0];
      const result = getSubCountyByCode(firstSubCounty.code);
      expect(result).toBeDefined();
      expect(result?.code).toBe(firstSubCounty.code);
    });

    test("should return undefined for invalid code", () => {
      expect(getSubCountyByCode("invalid")).toBeUndefined();
    });
  });
});

describe("Ward Functions", () => {
  describe("getAllWards", () => {
    test("should return all wards", () => {
      const result = getAllWards();
      expect(result.length).toBeGreaterThan(1000);
    });
  });

  describe("getWardsByConstituency", () => {
    test("should return wards for Westlands", () => {
      const result = getWardsByConstituency("Westlands");
      expect(result.length).toBeGreaterThan(0);
      expect(result.every((w) => w.constituency === "Westlands")).toBe(true);
    });

    test("should be case-insensitive", () => {
      const result1 = getWardsByConstituency("Westlands");
      const result2 = getWardsByConstituency("WESTLANDS");
      expect(result1.length).toBe(result2.length);
    });

    test("should return empty array for invalid constituency", () => {
      expect(getWardsByConstituency("InvalidConstituency")).toEqual([]);
    });

    test("should find Kitisuru in Westlands", () => {
      const result = getWardsByConstituency("Westlands");
      expect(result.some((w) => w.name === "Kitisuru")).toBe(true);
    });
  });

  describe("getWardsByName", () => {
    test("should return array of matching wards", () => {
      const result = getWardsByName("Central");
      expect(Array.isArray(result)).toBe(true);
      expect(result.length).toBeGreaterThan(0);
    });

    test("should be case-insensitive", () => {
      const result1 = getWardsByName("Kitisuru");
      const result2 = getWardsByName("KITISURU");
      expect(result1.length).toBe(result2.length);
    });

    test("should return empty array for non-existent ward", () => {
      expect(getWardsByName("InvalidWardXYZ123")).toEqual([]);
    });

    test("all returned wards should have matching name", () => {
      const result = getWardsByName("Central");
      result.forEach((ward) => {
        expect(ward.name.toLowerCase()).toBe("central");
      });
    });
  });

  describe("getWardByCode", () => {
    test("should find Kitisuru by code", () => {
      const result = getWardByCode("1366");
      expect(result).toBeDefined();
      expect(result?.name).toBe("Kitisuru");
    });

    test("should return undefined for invalid code", () => {
      expect(getWardByCode("invalid")).toBeUndefined();
      expect(getWardByCode("99999")).toBeUndefined();
    });

    test("should return correct constituency", () => {
      const result = getWardByCode("1366");
      expect(result?.constituency).toBe("Westlands");
    });
  });
});

describe("Search Functions", () => {
  describe("search", () => {
    test('should find results for "Nairobi"', () => {
      const results = search("Nairobi");
      expect(results.length).toBeGreaterThan(0);
    });

    test("should return results at multiple levels", () => {
      const results = search("Nairobi");
      const hasCounty = results.some((r) => r.county && !r.constituency);
      expect(hasCounty).toBe(true);
    });

    test("should be case-insensitive", () => {
      const results1 = search("nairobi");
      const results2 = search("NAIROBI");
      expect(results1.length).toBe(results2.length);
    });

    test("should handle partial matches", () => {
      const results = search("West");
      expect(results.length).toBeGreaterThan(0);
    });

    test("should return empty array for empty query", () => {
      expect(search("")).toEqual([]);
      expect(search("   ")).toEqual([]);
    });

    test("should return empty array for no matches", () => {
      expect(search("XYZ123InvalidQuery")).toEqual([]);
    });

    test("should find wards", () => {
      const results = search("Kitisuru");
      const hasWard = results.some((r) => r.ward);
      expect(hasWard).toBe(true);
    });

    test("should search by code", () => {
      const results = search("047");
      expect(results.some((r) => r.county?.code === "047")).toBe(true);
    });
  });

  describe("searchCounties", () => {
    test("should find counties only", () => {
      const results = searchCounties("Nai");
      expect(results.length).toBeGreaterThan(0);
      expect(results.every((c) => c.name || c.code)).toBe(true);
    });

    test("should return empty array for empty query", () => {
      expect(searchCounties("")).toEqual([]);
    });

    test("should be case-insensitive", () => {
      const results1 = searchCounties("nairobi");
      const results2 = searchCounties("NAIROBI");
      expect(results1.length).toBe(results2.length);
    });
  });

  describe("searchConstituencies", () => {
    test("should find constituencies", () => {
      const results = searchConstituencies("West");
      expect(results.length).toBeGreaterThan(0);
    });

    test("should return empty array for empty query", () => {
      expect(searchConstituencies("")).toEqual([]);
    });

    test("should search in constituency names and counties", () => {
      const results = searchConstituencies("Nairobi");
      expect(results.length).toBeGreaterThan(0);
    });
  });
});

describe("Statistics Functions", () => {
  describe("getStatistics", () => {
    test("should return correct structure", () => {
      const stats = getStatistics();
      expect(stats).toHaveProperty("counties");
      expect(stats).toHaveProperty("constituencies");
      expect(stats).toHaveProperty("subCounties");
      expect(stats).toHaveProperty("wards");
      expect(stats).toHaveProperty("avgConstituenciesPerCounty");
      expect(stats).toHaveProperty("avgWardsPerConstituency");
    });

    test("should return correct county count", () => {
      const stats = getStatistics();
      expect(stats.counties).toBe(47);
    });

    test("should have reasonable constituency count", () => {
      const stats = getStatistics();
      expect(stats.constituencies).toBeGreaterThan(250);
      expect(stats.constituencies).toBeLessThan(350);
    });

    test("should have reasonable ward count", () => {
      const stats = getStatistics();
      expect(stats.wards).toBeGreaterThan(1000);
      expect(stats.wards).toBeLessThan(2000);
    });

    test("should calculate valid averages", () => {
      const stats = getStatistics();
      expect(stats.avgConstituenciesPerCounty).toBeGreaterThan(0);
      expect(stats.avgWardsPerConstituency).toBeGreaterThan(0);
      expect(typeof stats.avgConstituenciesPerCounty).toBe("number");
      expect(typeof stats.avgWardsPerConstituency).toBe("number");
    });

    test("averages should be reasonable", () => {
      const stats = getStatistics();
      expect(stats.avgConstituenciesPerCounty).toBeGreaterThan(3);
      expect(stats.avgConstituenciesPerCounty).toBeLessThan(10);
      expect(stats.avgWardsPerConstituency).toBeGreaterThan(3);
      expect(stats.avgWardsPerConstituency).toBeLessThan(10);
    });
  });

  describe("getCountyStatistics", () => {
    test("should return statistics for Nairobi", () => {
      const stats = getCountyStatistics("Nairobi");
      expect(stats).toBeDefined();
      expect(stats?.county.name).toBe("Nairobi");
      expect(stats?.constituencies).toBeGreaterThan(0);
      expect(stats?.wards).toBeGreaterThan(0);
    });

    test("should return undefined for invalid county", () => {
      expect(getCountyStatistics("InvalidCounty")).toBeUndefined();
    });

    test("should be case-insensitive", () => {
      const stats1 = getCountyStatistics("Nairobi");
      const stats2 = getCountyStatistics("NAIROBI");
      expect(stats1?.constituencies).toBe(stats2?.constituencies);
    });

    test("all values should be positive numbers", () => {
      const stats = getCountyStatistics("Nairobi");
      expect(stats?.constituencies).toBeGreaterThan(0);
      expect(stats?.subCounties).toBeGreaterThanOrEqual(0);
      expect(stats?.wards).toBeGreaterThan(0);
    });
  });
});

describe("Validation Functions", () => {
  describe("validateLocation", () => {
    test("should return true for empty options", () => {
      expect(validateLocation({})).toBe(true);
    });

    test("should validate correct county", () => {
      expect(validateLocation({ county: "Nairobi" })).toBe(true);
    });

    test("should reject invalid county", () => {
      expect(validateLocation({ county: "InvalidCounty" })).toBe(false);
    });

    test("should validate correct county and constituency", () => {
      expect(
        validateLocation({
          county: "Nairobi",
          constituency: "Westlands",
        }),
      ).toBe(true);
    });

    test("should reject invalid constituency", () => {
      expect(
        validateLocation({
          county: "Nairobi",
          constituency: "InvalidConstituency",
        }),
      ).toBe(false);
    });

    test("should reject mismatched county and constituency", () => {
      expect(
        validateLocation({
          county: "Mombasa",
          constituency: "Westlands",
        }),
      ).toBe(false);
    });

    test("should validate complete hierarchy", () => {
      expect(
        validateLocation({
          county: "Nairobi",
          constituency: "Westlands",
          ward: "Kitisuru",
        }),
      ).toBe(true);
    });

    test("should reject invalid ward", () => {
      expect(
        validateLocation({
          county: "Nairobi",
          constituency: "Westlands",
          ward: "InvalidWard",
        }),
      ).toBe(false);
    });

    test("should validate sub-county", () => {
      const firstSubCounty = subCounties[0];
      expect(
        validateLocation({
          county: firstSubCounty.county,
          subCounty: firstSubCounty.name,
        }),
      ).toBe(true);
    });

    test("should be case-insensitive", () => {
      expect(
        validateLocation({
          county: "NAIROBI",
          constituency: "WESTLANDS",
          ward: "KITISURU",
        }),
      ).toBe(true);
    });

    test("should validate constituency without county", () => {
      expect(
        validateLocation({
          constituency: "Westlands",
        }),
      ).toBe(true);
    });

    test("should validate constituency and ward without county", () => {
      expect(
        validateLocation({
          constituency: "Westlands",
          ward: "Kitisuru",
        }),
      ).toBe(true);
    });
  });

  describe("isValidCountyCode", () => {
    test("should validate correct county code", () => {
      expect(isValidCountyCode("047")).toBe(true);
      expect(isValidCountyCode("001")).toBe(true);
    });

    test("should reject invalid county code", () => {
      expect(isValidCountyCode("999")).toBe(false);
      expect(isValidCountyCode("invalid")).toBe(false);
    });
  });

  describe("isValidConstituencyCode", () => {
    test("should validate correct constituency code", () => {
      expect(isValidConstituencyCode("274")).toBe(true);
    });

    test("should reject invalid constituency code", () => {
      expect(isValidConstituencyCode("invalid")).toBe(false);
      expect(isValidConstituencyCode("9999")).toBe(false);
    });
  });

  describe("isValidWardCode", () => {
    test("should validate correct ward code", () => {
      expect(isValidWardCode("1366")).toBe(true);
    });

    test("should reject invalid ward code", () => {
      expect(isValidWardCode("invalid")).toBe(false);
      expect(isValidWardCode("99999")).toBe(false);
    });
  });
});

describe("Utility Functions", () => {
  describe("getWardHierarchy", () => {
    test("should return complete hierarchy for valid ward", () => {
      const result = getWardHierarchy("1366");
      expect(result).toBeDefined();
      expect(result?.ward.name).toBe("Kitisuru");
      expect(result?.constituency.name).toBe("Westlands");
      expect(result?.county.name).toBe("Nairobi");
    });

    test("should return undefined for invalid ward code", () => {
      expect(getWardHierarchy("invalid")).toBeUndefined();
    });

    test("hierarchy should be connected", () => {
      const result = getWardHierarchy("1366");
      expect(result?.ward.constituency).toBe(result?.constituency.name);
      expect(result?.constituency.county).toBe(result?.county.name);
    });
  });

  describe("getAllWardsInCounty", () => {
    test("should return all wards in Nairobi", () => {
      const result = getAllWardsInCounty("Nairobi");
      expect(result.length).toBeGreaterThan(0);
    });

    test("should return empty array for invalid county", () => {
      expect(getAllWardsInCounty("InvalidCounty")).toEqual([]);
    });

    test("should be case-insensitive", () => {
      const result1 = getAllWardsInCounty("Nairobi");
      const result2 = getAllWardsInCounty("NAIROBI");
      expect(result1.length).toBe(result2.length);
    });

    test("all wards should belong to constituencies in that county", () => {
      const result = getAllWardsInCounty("Nairobi");
      const nairobiConstituencies = getConstituenciesByCounty("Nairobi");
      const constituencyNames = nairobiConstituencies.map((c) => c.name);

      result.forEach((ward) => {
        expect(constituencyNames).toContain(ward.constituency);
      });
    });
  });
});

describe("Data Integrity", () => {
  test("all counties should have unique codes", () => {
    const codes = counties.map((c) => c.code);
    const uniqueCodes = new Set(codes);
    expect(codes.length).toBe(uniqueCodes.size);
  });

  test("all counties should have unique names", () => {
    const names = counties.map((c) => c.name);
    const uniqueNames = new Set(names);
    expect(names.length).toBe(uniqueNames.size);
  });

  test("all constituencies should reference valid counties", () => {
    constituencies.forEach((constituency) => {
      const county = getCountyByName(constituency.county);
      expect(county).toBeDefined();
    });
  });

  test("all sub-counties should reference valid counties", () => {
    subCounties.forEach((subCounty) => {
      const county = getCountyByName(subCounty.county);
      expect(county).toBeDefined();
    });
  });

  test("all wards should reference valid constituencies", () => {
    const uniqueConstituencies = new Set(wards.map((w) => w.constituency));
    uniqueConstituencies.forEach((constituencyName) => {
      const constituency = getConstituencyByName(constituencyName);
      expect(constituency).toBeDefined();
    });
  });

  test("each county should have at least one constituency", () => {
    counties.forEach((county) => {
      const countyConstituencies = getConstituenciesByCounty(county.name);
      expect(countyConstituencies.length).toBeGreaterThan(0);
    });
  });

  test("each constituency should have at least one ward", () => {
    constituencies.forEach((constituency) => {
      const constituencyWards = getWardsByConstituency(constituency.name);
      expect(constituencyWards.length).toBeGreaterThan(0);
    });
  });

  test("ward codes should be unique", () => {
    const codes = wards.map((w) => w.code);
    const uniqueCodes = new Set(codes);
    expect(codes.length).toBe(uniqueCodes.size);
  });

  test("constituency codes should be unique", () => {
    const codes = constituencies.map((c) => c.code);
    const uniqueCodes = new Set(codes);
    expect(codes.length).toBe(uniqueCodes.size);
  });
});

describe("Edge Cases", () => {
  test("should handle empty strings gracefully", () => {
    expect(getCountyByName("")).toBeUndefined();
    expect(getConstituencyByName("")).toBeUndefined();
    expect(getSubCountyByName("")).toBeUndefined();
    expect(getWardsByName("")).toEqual([]);
    expect(search("")).toEqual([]);
  });

  test("should handle whitespace-only strings", () => {
    expect(getCountyByName("   ")).toBeUndefined();
    expect(getConstituencyByName("   ")).toBeUndefined();
    expect(search("   ")).toEqual([]);
  });

  test("should handle special characters", () => {
    expect(getCountyByName("Nai@robi")).toBeUndefined();
    expect(search("###")).toEqual([]);
  });

  test("should handle very long strings", () => {
    const longString = "a".repeat(1000);
    expect(getCountyByName(longString)).toBeUndefined();
    expect(search(longString)).toEqual([]);
  });

  test("should handle numbers as strings", () => {
    expect(getCountyByName("123")).toBeUndefined();
  });
});

describe("Performance", () => {
  test("search should complete in reasonable time", () => {
    const start = Date.now();
    search("Nairobi");
    const duration = Date.now() - start;
    expect(duration).toBeLessThan(100);
  });

  test("getStatistics should complete quickly", () => {
    const start = Date.now();
    getStatistics();
    const duration = Date.now() - start;
    expect(duration).toBeLessThan(50);
  });

  test("getAllWards should complete quickly", () => {
    const start = Date.now();
    getAllWards();
    const duration = Date.now() - start;
    expect(duration).toBeLessThan(10);
  });
});

describe("Integration Tests", () => {
  test("complete workflow: county -> constituency -> ward", () => {
    const nairobi = getCountyByName("Nairobi");
    expect(nairobi).toBeDefined();

    const constituencies = getConstituenciesByCounty("Nairobi");
    expect(constituencies.length).toBeGreaterThan(0);

    const westlands = constituencies.find((c) => c.name === "Westlands");
    expect(westlands).toBeDefined();

    const wardsInWestlands = getWardsByConstituency("Westlands");
    expect(wardsInWestlands.length).toBeGreaterThan(0);

    const kitisuru = wardsInWestlands.find((w) => w.name === "Kitisuru");
    expect(kitisuru).toBeDefined();
  });

  test("search and validate workflow", () => {
    const searchResults = search("Kitisuru");
    expect(searchResults.length).toBeGreaterThan(0);

    const firstResult = searchResults[0];

    const isValid = validateLocation({
      county: firstResult.county?.name,
      constituency: firstResult.constituency?.name,
      ward: firstResult.ward?.name,
    });
    expect(isValid).toBe(true);
  });

  test("code-based lookup workflow", () => {
    const ward = getWardByCode("1366");
    expect(ward).toBeDefined();

    const hierarchy = getWardHierarchy("1366");
    expect(hierarchy).toBeDefined();

    expect(hierarchy?.ward.code).toBe("1366");
    expect(hierarchy?.constituency.name).toBe(ward?.constituency);
  });
});
