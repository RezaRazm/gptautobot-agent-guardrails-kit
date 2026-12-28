# GPTAutoBot Agent Guardrails & ROI Kit

Open-source Markdown operating policies, strict JSON triage schemas, and a transparent Node.js ROI formula for small businesses deploying AI phone receptionists, WhatsApp queues, and shared-inbox workflows.

Published by [GPTAutoBot](https://gptautobot.com/) (maintained by Hand On Web Ltd, Chester, UK).

## What is inside

| File | Purpose | Interactive web version |
|---|---|---|
| `guardrail-templates/phone-receptionist.md` | Disclosure, tool allowlist, blocked actions, and warm SIP transfer checks for voice agents | [AI phone receptionist evaluation guide](https://gptautobot.com/guides/ai-phone-receptionists-small-business/) |
| `guardrail-templates/whatsapp-email-triage.md` | 14-day draft-only rollout plan and confidence gating for shared inboxes and WhatsApp | [WhatsApp and email triage guide](https://gptautobot.com/guides/whatsapp-email-triage-automation/) |
| `schemas/enquiry-triage.schema.json` | Strict JSON Schema (`additionalProperties: false`) for pre-reply intent classification | [Repeatable prompt workflows guide](https://gptautobot.com/guides/prompt-workflows-repeatable-operations/) |
| `scripts/roi-calculator.mjs` | Zero-dependency Node CLI calculating net monthly savings, QA overhead, and payback months | [Interactive AI automation ROI calculator](https://gptautobot.com/#roi-calculator) |

## Quick start

Run the ROI formula locally with your own team numbers:

```bash
node scripts/roi-calculator.mjs --daily=45 --minutes=4.5 --auto=68 --hourly=22 --days=22 --tool=180 --setup=950 --qa=3
```

Or customize your own policy specification and token spend directly in the browser with no sign-up:

- [Agent guardrail and escalation spec builder](https://gptautobot.com/tools/#spec-builder)
- [LLM workflow API cost estimator](https://gptautobot.com/tools/#api-cost-estimator)
- [Setting guardrails and human fallbacks for AI agents](https://gptautobot.com/guides/ai-agent-guardrails-and-fallbacks/)
- [How to calculate real AI automation ROI](https://gptautobot.com/guides/calculating-ai-automation-roi/)

## Why keep review hours in the ROI math

Small-business automation rarely achieves 100% deflection on day one. Accounting for loaded hourly staff cost (wages plus payroll overhead), realistic 60% to 75% automation share, and 2 to 5 hours per month of transcript quality review keeps payback estimates grounded before buying software.

## License

MIT — free to adapt for internal business workflows and client deployments.
