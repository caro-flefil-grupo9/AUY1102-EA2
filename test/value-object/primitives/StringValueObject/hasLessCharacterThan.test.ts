import FirstName from './__mocks__/FirstName';

describe('StringValueObject', () => {
  describe('has less character than', () => {
    it('should return "true" when string length is strictly less than the given limit', () => {
      const firstName = new FirstName('Ana');

      expect(firstName.hasLessCharacterThan(10)).toBe(true);
    });

    it('should return "false" when string length equals the given limit (boundary)', () => {
      const firstName = new FirstName('Pedro');

      expect(firstName.hasLessCharacterThan(5)).toBe(false);
    });

    it('should use default limit of 5 characters when no argument is provided', () => {
      const fourChars = new FirstName('Juan');
      const fiveChars = new FirstName('Pedro');

      expect(fourChars.hasLessCharacterThan()).toBe(true);
      expect(fiveChars.hasLessCharacterThan()).toBe(false);
    });
  });
});
