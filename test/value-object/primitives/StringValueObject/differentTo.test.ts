import FirstName from './__mocks__/FirstName';

describe('StringValueObject', () => {
  describe('different to', () => {
    it('should return "true" when the string values are different', () => {
      const firstName = new FirstName('Javier');

      expect(firstName.differentTo('Francisco')).toBe(true);
    });

    it('should return "false" when the string values are equal', () => {
      const firstName = new FirstName('Javier');

      expect(firstName.differentTo('Javier')).toBe(false);
    });

    it('should be case-sensitive when comparing strings', () => {
      const firstName = new FirstName('Javier');

      expect(firstName.differentTo('javier')).toBe(true);
    });
  });
});
