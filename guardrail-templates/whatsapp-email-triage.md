# WhatsApp and Shared Email Triage Policy

## Rollout phases
1. **Days 1 to 14 (Draft-only mode):** Classify incoming threads into strict JSON (`schemas/enquiry-triage.schema.json`) and save suggested replies as drafts inside the helpdesk or inbox. Do not auto-send.
2. **Weekly audit:** Measure the share of drafts sent with zero or minor edits and list every topic that missed context.
3. **Day 15+ (Allowlisted auto-reply):** Enable automatic sending only for narrow, verified intents (published hours, booking links, live order-status lookups) when `confidence >= 0.85`, `contains_complaint === false`, and `requires_custom_quote === false`.

## Platform hygiene
- Use the official WhatsApp Business Cloud API and respect the 24-hour customer-service window.
- Maintain one versioned facts document for hours, service area, and standard lead times so email and WhatsApp never drift out of sync.
