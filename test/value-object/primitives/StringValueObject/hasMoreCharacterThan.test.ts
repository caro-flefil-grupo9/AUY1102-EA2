import FirstName from './__mocks__/FirstName';

describe('StringValueObject', () => {
  describe('has more character than', () => {
    it('should return "true" when string length exceeds the given limit', () => {
      const firstName = new FirstName('Alejandro');

      expect(firstName.hasMoreCharacterThan(5)).toBe(true);
    });

    it('should return "false" when string length equals the given limit (boundary)', () => {
      const firstName = new FirstName('Pedro');

      expect(firstName.hasMoreCharacterThan(5)).toBe(false);
    });

    it('should use default limit of 30 characters when no argument is provided', () => {
      const thirtyChars = new FirstName('a'.repeat(30));
      const thirtyOneChars = new FirstName('a'.repeat(31));

      expect(thirtyChars.hasMoreCharacterThan()).toBe(false);
      expect(thirtyOneChars.hasMoreCharacterThan()).toBe(true);
    });
  });
});
