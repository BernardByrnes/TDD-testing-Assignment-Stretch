# Tax Calculator Assignment - Explanation

**Partners:** Bernard Mutambo, Mary Achero

## 1. Test-Driven Development (TDD) Approach

- We started by writing tests for the tax calculator before implementing the logic.
- Each tax bracket was tested separately: no tax (<12,000), 20% tax (12,000–36,000), and 40% tax (>36,000).
- After each test was written, we implemented just enough code to make the test pass, then ran the tests to verify.

## 2. Testing Tools

- We used Mocha as the test runner and Chai for assertions.
- Tests are located in the `test/taxCalculator.test.js` file.

## 3. Tax Calculator Logic

- If earnings are less than 12,000: tax is 0.
- If earnings are between 12,000 and 36,000: tax is 20% of the amount above 12,000.
- If earnings are above 36,000: tax is 20% of 24,000 (the range between 12,000 and 36,000) plus 40% of the amount above 36,000.

## 4. Linting

- ESLint was set up for code quality and consistency.

## 5. How to Run Tests

- Run `npx mocha` in the project directory to execute all tests.

## 6. Summary

- This approach ensures the code is correct, maintainable, and easy to extend or refactor in the future.
