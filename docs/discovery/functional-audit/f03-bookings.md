# F03 — Services and bookings

## 1. AS-IS capabilities

Service catalogue, duration, pricing, practitioner association, booking entry points and external booking links.

## 2. Outstanding verification

- [ ] Availability
- [ ] recurring schedules
- [ ] capacity
- [ ] calendar sync
- [ ] rescheduling
- [ ] cancellation policies
- [ ] appointment/class/course distinctions

## 3. Discovery questions

Which booking types are used? Who manages availability? Which bookings happen externally?

## 4. Actors and workflows

- Actors: administrator and relevant customers, members or partners; exact permissions TBD.
- Observe current workflow in Wix, including triggers, steps, exceptions and outputs.
- Record frequency, pain points and business rules before defining replacement requirements.

## 5. Candidate data entities

Services, practitioners, sessions, bookings, availability. Confirm schemas, volumes, relationships, exportability and retention requirements.

## 6. Technical dependencies and migration

- Identify Wix products, custom code, third-party services and integrations used by this capability.
- Record source-of-truth, export method, migration risks and reconciliation checks.
- Decide whether to replace, retain temporarily, integrate or retire each dependency.

## 7. Proposed acceptance criteria (TO-BE)

Publish services and schedules; complete applicable booking flows; prevent overbooking; preserve future bookings.

These are provisional targets, not confirmed requirements.

## 8. Reuse assessment

- Candidate module: `bookings`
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
