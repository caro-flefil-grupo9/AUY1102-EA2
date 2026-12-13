import FirstName from './__mocks__/FirstName';

describe('StringValueObject', () => {
  describe('is empty', () => {
    it('should return "true" when the string is empty', () => {
      const firstName = new FirstName('');

      expect(firstName.isEmpty()).toBe(true);
    });

    it('should return "false" when the string has characters', () => {
      const firstName = new FirstName('Javier');

      expect(firstName.isEmpty()).toBe(false);
    });

    it('should return "false" when the string contains whitespace characters', () => {
      const whitespace = new FirstName(' ');

      expect(whitespace.isEmpty()).toBe(false);
    });
  });
});
