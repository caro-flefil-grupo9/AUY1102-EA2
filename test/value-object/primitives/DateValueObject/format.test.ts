import { DateValueObject } from '../../../../src/value-object/primitives/date-value-object';

// Nota: estas pruebas cubren unicamente el metodo publico independiente format().
// La validacion del constructor (checkDateIsValue) contiene un defecto conocido
// reservado exclusivamente para el hotfix de Francisco Flefil.
describe('DateValueObject.format (comportamiento independiente)', () => {
  it('should convert a valid ISO date string to canonical ISO-8601 format', () => {
    const formatted = DateValueObject.prototype.format('2026-12-10');

    expect(formatted).toBe('2026-12-10T00:00:00.000Z');
  });

  it('should preserve UTC timestamp precision for valid full ISO strings', () => {
    const iso = '2026-12-12T15:30:45.000Z';

    expect(DateValueObject.prototype.format(iso)).toBe(iso);
  });

  it('should throw RangeError when formatting an unparseable date string', () => {
    expect(() => DateValueObject.prototype.format('not-a-valid-date')).toThrow(
      RangeError
    );
  });
});
