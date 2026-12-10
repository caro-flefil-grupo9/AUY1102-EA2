import FirstName from './__mocks__/FirstName';

describe('StringValueObject', () => {
  describe('to string', () => {
    it('should return the original string value', () => {
      const firstName = new FirstName('Javier');

      expect(firstName.toString()).toBe('Javier');
    });

    it('should return an empty string when initialized empty', () => {
      const emptyName = new FirstName('');

      expect(emptyName.toString()).toBe('');
    });
  });
});
