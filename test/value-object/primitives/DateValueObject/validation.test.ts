import { DateValueObject } from '../../../../src/value-object/primitives/date-value-object';

class ConcreteDateValueObject extends DateValueObject {
  protected throwErrorForInvalidDate(value: string): void {
    throw new Error(`Invalid date: ${value}`);
  }
}

describe('DateValueObject', () => {
  describe('validation and basic comparisons', () => {
    it('should accept a valid ISO date string', () => {
      const validDate = new ConcreteDateValueObject('2026-12-10T12:00:00.000Z');

      expect(validDate.value).toBe('2026-12-10T12:00:00.000Z');
    });

    it('should reject an invalid date string via throwErrorForInvalidDate', () => {
      expect(() => new ConcreteDateValueObject('not-a-valid-date')).toThrow(
        'Invalid date: not-a-valid-date'
      );
    });

    it('should compare two valid ISO dates correctly', () => {
      const earlier = new ConcreteDateValueObject('2026-12-10T00:00:00.000Z');

      expect(earlier.isBeforeThisDate('2026-12-12T00:00:00.000Z')).toBe(true);
      expect(earlier.isAfterThisDate('2026-12-08T00:00:00.000Z')).toBe(true);
    });
  });
});
