# GPTAutoBot Agent Guardrails & ROI Kit

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![DOI: 10.6084/m9.figshare.35510932.v1](https://img.shields.io/badge/DOI-10.6084%2Fm9.figshare.35510932.v1-blue.svg)](https://doi.org/10.6084/m9.figshare.35510932.v1)
[![Node.js: Zero Dependencies](https://img.shields.io/badge/Node.js-Zero%20Dependencies-2ea44f.svg)](package.json)
[![JSON Schema: Draft 2020-12](https://img.shields.io/badge/JSON%20Schema-Draft%202020--12-0969da.svg)](schemas/enquiry-triage.schema.json)

Open-source Markdown operating policies, strict JSON enquiry-triage schemas, and zero-dependency Node.js CLIs for calculating AI automation payback and LLM workflow API spend.

Published by [GPTAutoBot](https://gptautobot.com/) (maintained by Hand On Web Ltd, Chester, UK).

## What is inside

| File | Purpose | Web guide or browser tool |
|---|---|---|
| `guardrail-templates/phone-receptionist.md` | Disclosure, tool allowlist, blocked actions, and warm SIP transfer checks for voice agents | [AI phone receptionist evaluation guide](https://gptautobot.com/guides/ai-phone-receptionists-small-business/) |
| `guardrail-templates/whatsapp-email-triage.md` | 14-day draft-only rollout plan and confidence gating for shared inboxes and WhatsApp | [WhatsApp and email triage guide](https://gptautobot.com/guides/whatsapp-email-triage-automation/) |
| `schemas/enquiry-triage.schema.json` | Strict JSON Schema (`additionalProperties: false`) for pre-reply intent classification | [Repeatable prompt workflows guide](https://gptautobot.com/guides/prompt-workflows-repeatable-operations/) |
| `scripts/roi-calculator.mjs` | Zero-dependency Node CLI calculating net monthly savings, QA overhead, and payback months | [Interactive AI automation ROI calculator](https://gptautobot.com/#roi-calculator) |
| `scripts/llm-cost-estimator.mjs` | Zero-dependency Node CLI comparing standard, prompt-cached, and 50%-off batch API token costs | [LLM workflow API cost estimator](https://gptautobot.com/tools/#api-cost-estimator) |
| `scripts/verify.mjs` | Self-test script validating the JSON schema and both CLIs (`npm test`) | [Production chatbot failure modes](https://gptautobot.com/guides/comparing-ai-chatbot-tools-2026/) |

## Quick start

Run both calculators locally (Node 18+, zero `npm install` needed):

```bash
# 1. Model workflow payback (including loaded wages and monthly QA review hours)
node scripts/roi-calculator.mjs --daily=45 --minutes=4.5 --auto=68 --hourly=22 --days=22 --tool=180 --setup=950 --qa=3

# 2. Estimate monthly LLM API spend across standard, prompt-cached, or batch modes
node scripts/llm-cost-estimator.mjs --daily=120 --days=26 --in=1800 --out=350 --inRate=0.15 --outRate=0.60 --mode=cached

# 3. Run built-in self-tests
npm test
```

## Free browser utilities (zero sign-up)

- [Agent guardrail and escalation spec builder](https://gptautobot.com/tools/#spec-builder)
- [LLM workflow API cost estimator](https://gptautobot.com/tools/#api-cost-estimator)
- [Setting guardrails and human fallbacks for AI agents](https://gptautobot.com/guides/ai-agent-guardrails-and-fallbacks/)
- [How to calculate real AI automation ROI](https://gptautobot.com/guides/calculating-ai-automation-roi/)

## Why keep review hours in the ROI math

Small-business automation rarely achieves 100% deflection on day one. Accounting for loaded hourly staff cost (wages plus payroll overhead), realistic 60% to 75% automation share, and 2 to 5 hours per month of transcript quality review keeps payback estimates grounded before buying software.

## Archival DOI & developer listings

- **Archived software release (DOI):** [10.6084/m9.figshare.35510932.v1](https://doi.org/10.6084/m9.figshare.35510932.v1) on Springer Nature Figshare (`v1.1.0`)
- **Open-source directory listing:** [GPTAutoBot Agent Guardrails Kit on LibHunt](https://www.libhunt.com/r/gptautobot-agent-guardrails-kit)
- **Interactive 2026 LLM API cost chart:** [2026 LLM API Cost Benchmarks on Tableau Public](https://public.tableau.com/app/profile/gptautobot.benchmarks/viz/2026LLMAPICostBenchmarks-GPTAutoBot/Sheet1)
- **Citation metadata:** See [`CITATION.cff`](CITATION.cff) or use GitHub's *Cite this repository* menu.

## License

MIT — free to adapt for internal business workflows and client deployments.
