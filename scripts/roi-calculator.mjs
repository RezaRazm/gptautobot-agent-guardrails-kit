#!/usr/bin/env node
/**
 * Transparent AI Automation ROI Calculator CLI (MIT License)
 * Mirrors the exact browser formula published at https://gptautobot.com/#roi-calculator
 *
 * Usage:
 *   node scripts/roi-calculator.mjs --daily=45 --minutes=4.5 --auto=68 --hourly=22 --days=22 --tool=180 --setup=950 --qa=3
 */

const args = Object.fromEntries(
  process.argv.slice(2).map((arg) => {
    const [k, v] = arg.replace(/^--/, '').split('=');
    return [k, Number(v)];
  })
);

const cfg = {
  dailyItems: args.daily ?? 45,
  minutesPerItem: args.minutes ?? 4.5,
  automationPct: args.auto ?? 68,
  hourlyCost: args.hourly ?? 22,
  workingDays: args.days ?? 22,
  monthlyToolCost: args.tool ?? 180,
  setupCost: args.setup ?? 950,
  maintenanceHours: args.qa ?? 3,
};

const monthlyItems = cfg.dailyItems * cfg.workingDays;
const manualHours = (monthlyItems * cfg.minutesPerItem) / 60;
const manualCost = manualHours * cfg.hourlyCost;
const grossSavedHours = manualHours * (cfg.automationPct / 100);
const grossSavedValue = grossSavedHours * cfg.hourlyCost;
const reviewCost = cfg.maintenanceHours * cfg.hourlyCost;
const ongoingCost = cfg.monthlyToolCost + reviewCost;
const netMonthly = grossSavedValue - ongoingCost;
const netHours = grossSavedHours - cfg.maintenanceHours;
const netYearOne = netMonthly * 12 - cfg.setupCost;
const paybackMonths = netMonthly > 0 ? cfg.setupCost / netMonthly : Infinity;

console.log(JSON.stringify({
  inputs: cfg,
  monthlyItems,
  manualHours: Number(manualHours.toFixed(1)),
  manualCost: Math.round(manualCost),
  grossSavedHours: Number(grossSavedHours.toFixed(1)),
  grossSavedValue: Math.round(grossSavedValue),
  ongoingMonthlyCost: Math.round(ongoingCost),
  netMonthlySavings: Math.round(netMonthly),
  netHoursReclaimed: Number(netHours.toFixed(1)),
  paybackMonths: Number.isFinite(paybackMonths) ? Number(paybackMonths.toFixed(1)) : null,
  netYearOneGain: Math.round(netYearOne),
}, null, 2));
