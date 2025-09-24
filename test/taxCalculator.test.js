const taxCalculator = require("../taxCalculator");
const { expect } = require("chai");

describe("taxCalculator", () => {
  it("returns 0 tax for earnings less than 12000", () => {
    expect(taxCalculator(10000)).to.equal(0);
    expect(taxCalculator(0)).to.equal(0);
    expect(taxCalculator(11999)).to.equal(0);
  });

  it("returns 40% tax for earnings greater than 36000", () => {
    // 20% on 24,000 (from 12,000 to 36,000) = 4,800
    // 40% on amount above 36,000
    expect(taxCalculator(40000)).to.equal(
      0.2 * (36000 - 12000) + 0.4 * (40000 - 36000)
    ); // 4800 + 1600 = 6400
    expect(taxCalculator(50000)).to.equal(
      0.2 * (36000 - 12000) + 0.4 * (50000 - 36000)
    ); // 4800 + 5600 = 10400
    expect(taxCalculator(36001)).to.equal(
      0.2 * (36000 - 12000) + 0.4 * (36001 - 36000)
    ); // 4800 + 0.4 = 4800.4
  });

  it("returns 20% tax for earnings between 12000 and 36000", () => {
    expect(taxCalculator(12000)).to.equal(0.2 * (12000 - 12000)); // 0
    expect(taxCalculator(20000)).to.equal(0.2 * (20000 - 12000)); // 1600
    expect(taxCalculator(35999)).to.equal(0.2 * (35999 - 12000)); // 4799.8
  });
});
