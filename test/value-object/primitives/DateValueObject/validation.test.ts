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

  describe('regression suite for hotfix 1.0.1', () => {
    const baseDate = new ConcreteDateValueObject('2026-12-10T12:00:00.000Z');

    it('should return false for isBeforeThisDate and isAfterThisDate when dates are equal', () => {
      expect(baseDate.isBeforeThisDate('2026-12-10T12:00:00.000Z')).toBe(false);
      expect(baseDate.isAfterThisDate('2026-12-10T12:00:00.000Z')).toBe(false);
      expect(baseDate.equalsTo('2026-12-10T12:00:00.000Z')).toBe(true);
    });

    it('should return false when comparing against an inverted earlier/later date', () => {
      expect(baseDate.isBeforeThisDate('2026-12-09T00:00:00.000Z')).toBe(false);
      expect(baseDate.isAfterThisDate('2026-12-11T00:00:00.000Z')).toBe(false);
    });

    it('should return true when date is strictly inside an interval', () => {
      expect(
        baseDate.isBetweenTheDates(
          '2026-12-01T00:00:00.000Z',
          '2026-12-20T00:00:00.000Z'
        )
      ).toBe(true);
    });

    it('should return false when date is outside or on the boundary of an interval', () => {
      expect(
        baseDate.isBetweenTheDates(
          '2026-12-11T00:00:00.000Z',
          '2026-12-20T00:00:00.000Z'
        )
      ).toBe(false);
      expect(
        baseDate.isBetweenTheDates(
          '2026-12-01T00:00:00.000Z',
          '2026-12-09T00:00:00.000Z'
        )
      ).toBe(false);
      expect(
        baseDate.isBetweenTheDates(
          '2026-12-10T12:00:00.000Z',
          '2026-12-20T00:00:00.000Z'
        )
      ).toBe(false);
    });

    it('should reject invalid dates passed to comparison and interval methods', () => {
      expect(() => baseDate.isBeforeThisDate('invalid-before')).toThrow(
        'Invalid date: invalid-before'
      );
      expect(() => baseDate.isAfterThisDate('invalid-after')).toThrow(
        'Invalid date: invalid-after'
      );
      expect(() =>
        baseDate.isBetweenTheDates('invalid-start', '2026-12-20T00:00:00.000Z')
      ).toThrow('Invalid date: invalid-start');
      expect(() =>
        baseDate.isBetweenTheDates('2026-12-01T00:00:00.000Z', 'invalid-end')
      ).toThrow('Invalid date: invalid-end');
    });
  });
});
