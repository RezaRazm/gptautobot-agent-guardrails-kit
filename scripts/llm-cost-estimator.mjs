#!/usr/bin/env node
/**
 * Zero-dependency LLM Workflow API Cost Estimator CLI (MIT License)
 * Mirrors the browser calculator at https://gptautobot.com/tools/#api-cost-estimator
 *
 * Usage:
 *   node scripts/llm-cost-estimator.mjs --daily=120 --days=26 --in=1800 --out=350 --inRate=0.15 --outRate=0.60 --mode=cached
 *   Modes: standard | cached (70% system prompt cache hit at 75% discount) | batch (50% off)
 */

const rawArgs = Object.fromEntries(
  process.argv.slice(2).map((arg) => {
    const [k, v] = arg.replace(/^--/, '').split('=');
    return [k, v];
  })
);

const num = (k, def) => (rawArgs[k] !== undefined && Number.isFinite(Number(rawArgs[k])) ? Number(rawArgs[k]) : def);
const mode = ['standard', 'cached', 'batch'].includes(rawArgs.mode) ? rawArgs.mode : 'standard';

const cfg = {
  dailyRuns: num('daily', 120),
  activeDays: num('days', 26),
  inputTokens: num('in', 1800),
  outputTokens: num('out', 350),
  inputRatePer1M: num('inRate', 0.15),
  outputRatePer1M: num('outRate', 0.6),
  cacheHitShare: num('cacheHit', 0.7),
  cacheDiscount: num('cacheDiscount', 0.75),
  mode,
};

let effInRate = cfg.inputRatePer1M;
let effOutRate = cfg.outputRatePer1M;
if (mode === 'cached') {
  effInRate = cfg.inputRatePer1M * ((1 - cfg.cacheHitShare) + cfg.cacheHitShare * (1 - cfg.cacheDiscount));
} else if (mode === 'batch') {
  effInRate = cfg.inputRatePer1M * 0.5;
  effOutRate = cfg.outputRatePer1M * 0.5;
}

const monthlyRuns = cfg.dailyRuns * cfg.activeDays;
const monthlyInputTokens = monthlyRuns * cfg.inputTokens;
const monthlyOutputTokens = monthlyRuns * cfg.outputTokens;
const monthlyUsd = (monthlyInputTokens / 1_000_000) * effInRate + (monthlyOutputTokens / 1_000_000) * effOutRate;
const perThousandUsd = monthlyRuns > 0 ? (monthlyUsd / monthlyRuns) * 1000 : 0;

console.log(JSON.stringify({
  mode,
  monthlyRuns,
  monthlyInputMillions: Number((monthlyInputTokens / 1_000_000).toFixed(2)),
  monthlyOutputMillions: Number((monthlyOutputTokens / 1_000_000).toFixed(2)),
  effectiveInputRatePer1M: Number(effInRate.toFixed(4)),
  effectiveOutputRatePer1M: Number(effOutRate.toFixed(4)),
  estimatedMonthlyUsd: Number(monthlyUsd.toFixed(2)),
  costPer1000RunsUsd: Number(perThousandUsd.toFixed(2)),
  estimatedAnnualUsd: Number((monthlyUsd * 12).toFixed(2)),
}, null, 2));
