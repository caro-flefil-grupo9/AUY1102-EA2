import {
  EnumValueObject,
  NumberValueObject,
  StringValueObject,
} from '../../src';
import {
  renderGreetingPage,
  sanitizeUsername,
} from '../../src/quality/insecure-1-object';
import {
  buildParameterizedUserQuery,
  safeParseJson,
} from '../../src/quality/insecure-2-object';

enum EnrollmentStatus {
  ACTIVE = 'ACTIVE',
  COMPLETED = 'COMPLETED',
}

class StudentName extends StringValueObject {}
class StudentAge extends NumberValueObject {}
class StudentStatus extends EnumValueObject<EnrollmentStatus> {
  constructor(value: EnrollmentStatus) {
    super(value, Object.values(EnrollmentStatus));
  }

  protected throwErrorForInvalidValue(value: EnrollmentStatus): void {
    throw new Error(`Invalid enrollment status: ${String(value)}`);
  }
}

describe('Integration: Value Objects + Security Utilities workflow', () => {
  it('should compose value objects, serialize payload, build parameterized query and render safe HTML', () => {
    const rawName = '<script>alert(1)</script>Javier Caro';
    const sanitizedName = new StudentName(sanitizeUsername(rawName));
    const age = new StudentAge(22);
    const minimumAge = new StudentAge(18);
    const status = new StudentStatus(EnrollmentStatus.ACTIVE);

    expect(sanitizedName.isEmpty()).toBe(false);
    expect(sanitizedName.hasMoreCharacterThan(30)).toBe(false);
    expect(age.isBiggerThan(minimumAge)).toBe(true);
    expect(status.value).toBe(EnrollmentStatus.ACTIVE);

    const payloadJson = JSON.stringify({
      name: sanitizedName.toString(),
      age: age.value,
      status: status.value,
    });
    const parsed = safeParseJson<{
      name: string;
      age: number;
      status: string;
    }>(payloadJson);

    expect(parsed).toEqual({
      name: 'scriptalert1scriptJavier Caro',
      age: 22,
      status: 'ACTIVE',
    });

    const dbQuery = buildParameterizedUserQuery(sanitizedName.toString());
    expect(dbQuery.query).toBe('SELECT * FROM Users WHERE username = ?');
    expect(dbQuery.params).toEqual(['scriptalert1scriptJavier Caro']);

    const greetingHtml = renderGreetingPage(rawName);
    expect(greetingHtml).not.toContain('<script>');
    expect(greetingHtml).toContain('Hello scriptalert1scriptJavier Caro');
  });

  it('should reject invalid domain state across integrated components', () => {
    const invalidStatus = 'DROPPED' as unknown as EnrollmentStatus;

    expect(() => new StudentStatus(invalidStatus)).toThrow(
      'Invalid enrollment status: DROPPED'
    );
    expect(safeParseJson('{broken-payload')).toBeNull();
  });
});
