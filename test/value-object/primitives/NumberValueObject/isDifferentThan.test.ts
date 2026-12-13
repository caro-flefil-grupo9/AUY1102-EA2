import Age from './__mocks__/Age';

describe('NumberValueObject', () => {
  describe('isDifferentThan', () => {
    it('should return "true" when both values are different', () => {
      const actualAge = new Age(25);
      const differentAge = new Age(30);

      expect(actualAge.isDifferentThan(differentAge)).toBe(true);
    });

    it('should return "false" when both values are equal', () => {
      const actualAge = new Age(25);
      const sameAge = new Age(25);

      expect(actualAge.isDifferentThan(sameAge)).toBe(false);
    });

    it('should handle boundary values (zero, negatives and decimals) deterministically', () => {
      expect(new Age(0).isDifferentThan(new Age(0))).toBe(false);
      expect(new Age(-10).isDifferentThan(new Age(-10))).toBe(false);
      expect(new Age(-10).isDifferentThan(new Age(10))).toBe(true);
      expect(new Age(1.5).isDifferentThan(new Age(1.5))).toBe(false);
      expect(new Age(1.5).isDifferentThan(new Age(1.6))).toBe(true);
    });
  });
});
