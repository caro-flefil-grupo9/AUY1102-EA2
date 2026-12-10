'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const appRoot = process.env.ACCEPTANCE_APP_ROOT || process.cwd();
const distEntry = path.join(appRoot, 'dist', 'index.js');
const insecure1Entry = path.join(appRoot, 'dist', 'quality', 'insecure-1-object.js');
const insecure2Entry = path.join(appRoot, 'dist', 'quality', 'insecure-2-object.js');

const results = [];

function check(id, description, fn) {
  try {
    fn();
    results.push({ id, description, status: 'PASS' });
    console.log(`[PASS] ${id}: ${description}`);
  } catch (err) {
    results.push({ id, description, status: 'FAIL', error: err.message });
    console.error(`[FAIL] ${id}: ${description} -> ${err.message}`);
    throw err;
  }
}

console.log('=== AUY1102 Acceptance Testing Suite ===');
console.log(`App root: ${appRoot}`);

// AC-01: Compiled artifact exists and loads
let lib;
check('AC-01', 'Compiled TypeScript artifact dist/index.js exists and loads in Node.js', () => {
  assert.equal(fs.existsSync(distEntry), true, `Missing compiled artifact at ${distEntry}`);
  lib = require(distEntry);
  assert.equal(typeof lib, 'object');
});

// AC-02: Public symbols exported
check('AC-02', 'Library exports all expected Value Object classes', () => {
  const expectedExports = [
    'EnumValueObject',
    'NumberValueObject',
    'StringValueObject',
    'DateValueObject',
  ];
  for (const symbolName of expectedExports) {
    assert.equal(
      typeof lib[symbolName],
      'function',
      `Expected export "${symbolName}" to be a class/function`
    );
  }
});

// AC-03: Numeric comparisons and boundary cases
check('AC-03', 'NumberValueObject performs valid and boundary numeric comparisons', () => {
  class AcceptanceNumber extends lib.NumberValueObject {}
  const twenty = new AcceptanceNumber(20);
  const ten = new AcceptanceNumber(10);
  const anotherTwenty = new AcceptanceNumber(20);

  assert.equal(twenty.isBiggerThan(ten), true);
  assert.equal(ten.isBiggerThan(twenty), false);
  assert.equal(twenty.isBiggerThan(anotherTwenty), false);
  assert.equal(ten.isSmallerThan(twenty), true);
  assert.equal(twenty.isSmallerThan(anotherTwenty), false);
  assert.equal(twenty.equalsTo(anotherTwenty), true);
  assert.equal(twenty.equalsTo(ten), false);
  assert.equal(twenty.isDifferentThan(ten), true);
  assert.equal(twenty.isDifferentThan(anotherTwenty), false);
});

// AC-04: String operations and boundary lengths
check('AC-04', 'StringValueObject handles string comparisons, emptiness and length boundaries', () => {
  class AcceptanceString extends lib.StringValueObject {}
  const name = new AcceptanceString('AUY1102');
  const empty = new AcceptanceString('');
  const fiveChars = new AcceptanceString('12345');
  const thirtyChars = new AcceptanceString('a'.repeat(30));
  const thirtyOneChars = new AcceptanceString('a'.repeat(31));

  assert.equal(name.toString(), 'AUY1102');
  assert.equal(name.equalsTo('AUY1102'), true);
  assert.equal(name.differentTo('OTHER'), true);
  assert.equal(empty.isEmpty(), true);
  assert.equal(name.isEmpty(), false);
  assert.equal(fiveChars.hasLessCharacterThan(5), false);
  assert.equal(thirtyChars.hasMoreCharacterThan(30), false);
  assert.equal(thirtyOneChars.hasMoreCharacterThan(30), true);
});

// AC-05: Enum validation
check('AC-05', 'EnumValueObject accepts allowed values and rejects invalid values', () => {
  class AcceptanceStatus extends lib.EnumValueObject {
    constructor(value) {
      super(value, ['READY', 'RELEASED']);
    }
    throwErrorForInvalidValue(value) {
      throw new Error(`Invalid status: ${value}`);
    }
  }

  const valid = new AcceptanceStatus('READY');
  assert.equal(valid.value, 'READY');
  assert.throws(() => new AcceptanceStatus('INVALID'), /Invalid status: INVALID/);
});

// AC-06: Security helpers in compiled output
check('AC-06', 'Compiled security utilities neutralize XSS and parameterize SQL queries', () => {
  const sec1 = require(insecure1Entry);
  const sec2 = require(insecure2Entry);

  const html = sec1.renderGreetingPage('<script>alert("xss")</script>Duoc');
  assert.equal(html.includes('<script>'), false);

  const escaped = sec2.escapeHtml('<img src=x onerror=alert(1)>');
  assert.equal(escaped.includes('<img'), false);

  const query = sec2.buildParameterizedUserQuery("admin' OR '1'='1");
  assert.equal(query.query, 'SELECT * FROM Users WHERE username = ?');
  assert.deepEqual(query.params, ["admin' OR '1'='1"]);
});

// AC-08: DateValueObject validation and interval comparisons (hotfix 1.0.1)
check('AC-08', 'DateValueObject accepts valid ISO dates, compares intervals and rejects invalid dates', () => {
  class AcceptanceDate extends lib.DateValueObject {
    throwErrorForInvalidDate(value) {
      throw new Error(`Invalid date: ${value}`);
    }
  }

  const valid = new AcceptanceDate('2026-12-10T12:00:00.000Z');
  assert.equal(valid.value, '2026-12-10T12:00:00.000Z');
  assert.equal(valid.isBetweenTheDates('2026-12-01T00:00:00.000Z', '2026-12-20T00:00:00.000Z'), true);
  assert.throws(() => new AcceptanceDate('not-a-valid-date'), /Invalid date: not-a-valid-date/);
});

// AC-07: Production container runtime contract (verified when running inside Linux container)
if (process.env.ACCEPTANCE_STRICT_CONTAINER === 'true') {
  check('AC-07', 'Container runtime enforces NODE_ENV=production and non-root execution', () => {
    assert.equal(process.env.NODE_ENV, 'production', 'NODE_ENV must be production');
    if (typeof process.getuid === 'function') {
      assert.notEqual(process.getuid(), 0, 'Container must not run as root (uid 0)');
    }
  });
}

// Optional explicit controlled negative diagnostic check (disabled by default)
if (process.env.ACCEPTANCE_DIAGNOSTIC_FAIL === 'true') {
  check(
    'AC-DIAG-NEG',
    'Prueba negativa controlada: verificacion deliberada de rechazo ante criterio incumplido',
    () => {
      assert.equal(
        typeof lib.NonExistentMandatorySymbol,
        'function',
        'Controlled negative acceptance check: expected NonExistentMandatorySymbol to demonstrate pipeline blocking'
      );
    }
  );
}

console.log(`=== Acceptance Summary: ${results.length}/${results.length} checks PASSED ===`);
process.exit(0);
