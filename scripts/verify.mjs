import assert from 'node:assert/strict';
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';

// 1. Validate JSON schema parses and enforces strict additionalProperties: false
const schema = JSON.parse(fs.readFileSync('schemas/enquiry-triage.schema.json', 'utf8'));
assert.equal(schema.additionalProperties, false);
assert.ok(schema.required.includes('contains_complaint'));

// 2. Verify ROI CLI
const roiOut = JSON.parse(execFileSync('node', ['scripts/roi-calculator.mjs'], { encoding: 'utf8' }));
assert.equal(roiOut.monthlyItems, 990);
assert.equal(roiOut.netMonthlySavings, 865);
assert.equal(roiOut.paybackMonths, 1.1);

// 3. Verify LLM API Cost CLI across standard, cached, and batch modes
const stdOut = JSON.parse(execFileSync('node', ['scripts/llm-cost-estimator.mjs', '--mode=standard'], { encoding: 'utf8' }));
const cachedOut = JSON.parse(execFileSync('node', ['scripts/llm-cost-estimator.mjs', '--mode=cached'], { encoding: 'utf8' }));
const batchOut = JSON.parse(execFileSync('node', ['scripts/llm-cost-estimator.mjs', '--mode=batch'], { encoding: 'utf8' }));

assert.equal(stdOut.monthlyRuns, 3120);
assert.ok(cachedOut.estimatedMonthlyUsd < stdOut.estimatedMonthlyUsd);
assert.equal(batchOut.estimatedMonthlyUsd, Number((stdOut.estimatedMonthlyUsd * 0.5).toFixed(2)));

console.log('ALL CHECKS PASSED:', {
  schemaRequired: schema.required.length,
  roiNetMonthly: roiOut.netMonthlySavings,
  stdMonthlyUsd: stdOut.estimatedMonthlyUsd,
  cachedMonthlyUsd: cachedOut.estimatedMonthlyUsd,
  batchMonthlyUsd: batchOut.estimatedMonthlyUsd,
});
