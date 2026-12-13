import { Seasons, SEASONS } from './__mocks__/Seasons';

describe('EnumValueObject', () => {
  describe('check value is valid', () => {
    it.each(Object.values(SEASONS))(
      'should create a valid Seasons instance for %s',
      (season) => {
        const result = new Seasons(season);

        expect(result).toBeInstanceOf(Seasons);
        expect(result.value).toBe(season);
        expect(result.validValues).toContain(season);
      }
    );

    it('should throw an error when initialized with an invalid enum value', () => {
      const invalidSeason = 'MONSOON' as unknown as SEASONS;

      expect(() => new Seasons(invalidSeason)).toThrow(
        'the value: MONSOON, no exists on seasons'
      );
    });

    it('should throw an error when checkValueIsValid receives a value outside validValues', () => {
      const validSeason = new Seasons(SEASONS.WINTER);
      const invalidSeason = 'UNKNOWN' as unknown as SEASONS;

      expect(() => validSeason.checkValueIsValid(invalidSeason)).toThrow(
        'the value: UNKNOWN, no exists on seasons'
      );
    });
  });
});
