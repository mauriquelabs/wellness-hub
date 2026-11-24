# F04 — Memberships and pricing plans

## 1. AS-IS capabilities

Previously reported annual plans: Wellness Pass €99, practitioner €120, business/charity €250; advertised benefits and preferred rates.

## 2. Outstanding verification

- [ ] Renewal
- [ ] cancellation
- [ ] expiry
- [ ] entitlement enforcement
- [ ] manual assignment
- [ ] benefit tracking
- [ ] payment provider

## 3. Discovery questions

Which benefits are enforced automatically? Are plans recurring? How are exceptions handled?

## 4. Actors and workflows

- Actors: administrator and relevant customers, members or partners; exact permissions TBD.
- Observe current workflow in Wix, including triggers, steps, exceptions and outputs.
- Record frequency, pain points and business rules before defining replacement requirements.

## 5. Candidate data entities

Plans, memberships, entitlements, subscriptions, payments. Confirm schemas, volumes, relationships, exportability and retention requirements.

## 6. Technical dependencies and migration

- Identify Wix products, custom code, third-party services and integrations used by this capability.
- Record source-of-truth, export method, migration risks and reconciliation checks.
- Decide whether to replace, retain temporarily, integrate or retire each dependency.

## 7. Proposed acceptance criteria (TO-BE)

Preserve paid access and expiry dates; enforce validated entitlements; avoid duplicate billing.

These are provisional targets, not confirmed requirements.

## 8. Reuse assessment

- Candidate module: `memberships`
- Reuse validated: No
- Extract only after implementation demonstrates a stable boundary and a second use case supports reuse.
- Keep business-specific rules and branding outside reusable modules.

## 9. Discovery record

| Field                  | Value |
| ---------------------- | ----- |
| Evidence / screenshots | TBD   |
| Business rules         | TBD   |
| Pain points            | TBD   |
| Priority               | TBD   |
| Validated by / date    | TBD   |
| Decision               | TBD   |
