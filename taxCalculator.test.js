const taxCalculator = require("./taxCalculator");

describe("taxCalculator", () => {
  it("returns 0 tax for earnings less than 12000", () => {
    expect(taxCalculator(10000)).toBe(0);
    expect(taxCalculator(0)).toBe(0);
    expect(taxCalculator(11999)).toBe(0);
  });
});
