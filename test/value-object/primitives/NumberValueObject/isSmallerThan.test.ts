import Age from './__mocks__/Age';

describe('NumberValueObject', () => {
  const referenceAge = 18;

  describe('smaller than', () => {
    it('should return "true" when value is strictly smaller than reference', () => {
      const actualAge = new Age(10);
      const biggerAge = new Age(referenceAge);

      expect(actualAge.isSmallerThan(biggerAge)).toBe(true);
    });

    it('should return "false" when value is bigger than reference', () => {
      const actualAge = new Age(25);
      const smallerAge = new Age(referenceAge);

      expect(actualAge.isSmallerThan(smallerAge)).toBe(false);
    });

    it('should return "false" when both values are equal (boundary case)', () => {
      const actualAge = new Age(referenceAge);
      const equalAge = new Age(referenceAge);

      expect(actualAge.isSmallerThan(equalAge)).toBe(false);
    });

    it('should handle zero and negative boundary comparisons deterministically', () => {
      expect(new Age(-5).isSmallerThan(new Age(-1))).toBe(true);
      expect(new Age(0).isSmallerThan(new Age(-1))).toBe(false);
    });
  });
});
