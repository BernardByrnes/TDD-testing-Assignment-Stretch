function taxCalculator(earnings) {
  if (earnings < 12000) {
    return 0;
  } else if (earnings <= 36000) {
    return 0.2 * (earnings - 12000);
  } else {
    // 20% on 24,000 (from 12,000 to 36,000), 40% on the rest
    return 0.2 * (36000 - 12000) + 0.4 * (earnings - 36000);
  }
}

module.exports = taxCalculator;
