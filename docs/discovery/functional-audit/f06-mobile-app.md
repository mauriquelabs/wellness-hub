# F06 — Mobile application

## 1. AS-IS capabilities

Prior audit reports an app announcement advertising discovery and booking; actual app not inspected.

## 2. Outstanding verification

- [ ] App type
- [ ] iOS/Android distribution
- [ ] authentication
- [ ] push
- [ ] messaging
- [ ] booking history
- [ ] memberships
- [ ] payments
- [ ] store ownership

## 3. Discovery questions

Which Wix app is used? Who owns store accounts and identifiers? Which features are actually used?

## 4. Actors and workflows

- Actors: administrator and relevant customers, members or partners; exact permissions TBD.
- Observe current workflow in Wix, including triggers, steps, exceptions and outputs.
- Record frequency, pain points and business rules before defining replacement requirements.

## 5. Candidate data entities

App configuration, accounts, notification preferences, store identifiers. Confirm schemas, volumes, relationships, exportability and retention requirements.

## 6. Technical dependencies and migration

- Identify Wix products, custom code, third-party services and integrations used by this capability.
- Record source-of-truth, export method, migration risks and reconciliation checks.
- Decide whether to replace, retain temporarily, integrate or retire each dependency.

## 7. Proposed acceptance criteria (TO-BE)

Validate core mobile journeys; establish migration path for existing users; preserve access to bookings and memberships.

These are provisional targets, not confirmed requirements.

## 8. Reuse assessment

- Candidate module: `mobile-app`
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
