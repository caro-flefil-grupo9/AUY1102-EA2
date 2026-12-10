'use strict';

const assert = require('node:assert/strict');
const { performance } = require('node:perf_hooks');
const path = require('node:path');

const distRoot = path.join(process.cwd(), 'dist');
const { NumberValueObject, StringValueObject, EnumValueObject } = require(
  path.join(distRoot, 'index.js')
);
const { sanitizeUsername } = require(
  path.join(distRoot, 'quality', 'insecure-1-object.js')
);
const { escapeHtml } = require(
  path.join(distRoot, 'quality', 'insecure-2-object.js')
);

class StressNumber extends NumberValueObject {}
class StressString extends StringValueObject {}
class StressEnum extends EnumValueObject {
  constructor(value) {
    super(value, ['A', 'B', 'C']);
  }
  throwErrorForInvalidValue(value) {
    throw new Error(`Invalid: ${value}`);
  }
}

const ITERATIONS = Number(process.env.STRESS_ITERATIONS || 50000);
const SECURITY_ITERATIONS = Number(process.env.STRESS_SECURITY_ITERATIONS || 20000);

console.log('=== Local Lightweight Stress Benchmark (AUY1102) ===');
console.log(
  'Nota: prueba de estres local ligera y reproducible sobre la libreria compilada (no representa carga de un servidor productivo).'
);

const memBefore = process.memoryUsage().heapUsed;
const startVo = performance.now();

let comparisons = 0;
for (let i = 0; i < ITERATIONS; i += 1) {
  const n1 = new StressNumber(i);
  const n2 = new StressNumber(i - 1);
  assert.equal(n1.isBiggerThan(n2), true);
  assert.equal(n2.isSmallerThan(n1), true);

  const s = new StressString(`user_${i}`);
  assert.equal(s.isEmpty(), false);
  assert.equal(s.hasMoreCharacterThan(30), false);

  const e = new StressEnum(i % 2 === 0 ? 'A' : 'B');
  assert.ok(e.value === 'A' || e.value === 'B');
  comparisons += 1;
}

const voDurationMs = performance.now() - startVo;

const startSec = performance.now();
for (let i = 0; i < SECURITY_ITERATIONS; i += 1) {
  const clean = sanitizeUsername(`<script>alert(${i})</script>User_${i}`);
  const escaped = escapeHtml(`<div data-id="${i}">&'${clean}'</div>`);
  assert.equal(escaped.includes('<script>'), false);
}
const secDurationMs = performance.now() - startSec;
const memAfter = process.memoryUsage().heapUsed;

const voOpsPerSec = Math.round((comparisons / voDurationMs) * 1000);
const secOpsPerSec = Math.round((SECURITY_ITERATIONS / secDurationMs) * 1000);
const heapDeltaMb = ((memAfter - memBefore) / (1024 * 1024)).toFixed(2);

console.log(`Value Objects iterations : ${comparisons.toLocaleString('en-US')}`);
console.log(`Value Objects duration   : ${voDurationMs.toFixed(2)} ms (${voOpsPerSec.toLocaleString('en-US')} ops/s)`);
console.log(`Security iterations      : ${SECURITY_ITERATIONS.toLocaleString('en-US')}`);
console.log(`Security duration        : ${secDurationMs.toFixed(2)} ms (${secOpsPerSec.toLocaleString('en-US')} ops/s)`);
console.log(`Heap delta               : ${heapDeltaMb} MB`);
console.log('=== Stress Benchmark PASSED (0 errors) ===');
