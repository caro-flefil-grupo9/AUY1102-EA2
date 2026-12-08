import Age from './__mocks__/Age';

describe('NumberValueObject', () => {
  describe('equals to', () => {
    it('should return "true" when both values are equal', () => {
      const actualAge = new Age(25);
      const sameAge = new Age(25);

      expect(actualAge.equalsTo(sameAge)).toBe(true);
    });

    it('should return "false" when values are different', () => {
      const actualAge = new Age(25);
      const differentAge = new Age(26);

      expect(actualAge.equalsTo(differentAge)).toBe(false);
    });

    it('should handle zero and negative equality deterministically', () => {
      expect(new Age(0).equalsTo(new Age(0))).toBe(true);
      expect(new Age(-10).equalsTo(new Age(-10))).toBe(true);
      expect(new Age(-10).equalsTo(new Age(10))).toBe(false);
    });
  });
});
