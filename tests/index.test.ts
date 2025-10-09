import { counties, constituencies, subCounties, wards } from "../src/index";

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
