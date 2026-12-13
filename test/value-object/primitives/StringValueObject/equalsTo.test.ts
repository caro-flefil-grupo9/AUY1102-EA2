import FirstName from './__mocks__/FirstName';

describe('StringValueObject', () => {
  describe('equals to', () => {
    it('should return "true" when the string values are identical', () => {
      const firstName = new FirstName('Javier');

      expect(firstName.equalsTo('Javier')).toBe(true);
    });

    it('should return "false" when the string values are different', () => {
      const firstName = new FirstName('Javier');

      expect(firstName.equalsTo('Francisco')).toBe(false);
    });

    it('should distinguish empty string from non-empty string', () => {
      const emptyName = new FirstName('');

      expect(emptyName.equalsTo('')).toBe(true);
      expect(emptyName.equalsTo(' ')).toBe(false);
    });
  });
});
