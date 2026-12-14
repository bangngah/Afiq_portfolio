# Verification

Automated commands: npm test; npm run build.

API tests cover disconnected health, unknown API routes, published project filtering/sorting, and safe database-error responses. Database queries are mocked. These tests do not prove MongoDB connectivity or persistence.

Manual acceptance checklist (run with a real MongoDB instance):

- Seed twice; confirm three starter slugs appear once, not twice.
- Visit all five sidebar routes and a nonexistent URL.
- Refresh /projects and /blogs in the production server.
- Switch dark/light themes and refresh to confirm persistence.
- Hide/show sidebar; press Escape; use keyboard Tab navigation.
- Try a narrow mobile viewport; sidebar begins closed; cards stack.
- Query /api/projects and verify seeded content.
- Add unpublished content; confirm it is absent from the API.
- Add a published blog; confirm its summary renders on /blogs.
- Restart MongoDB and the app; confirm records remain.
- Stop database temporarily; confirm errors do not show a success state.
- Confirm contact/resume are honestly labelled as future functionality.

Execution evidence for this delivery is recorded in docs/DELIVERY-CHECKS.md.
