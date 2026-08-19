# AutoGroX Enquiry Persistence

The public contact form now submits through the existing tRPC client to `enquiries.create`. The procedure validates the full name, phone, email, optional company, improvement request, and optional enquiry type with Zod before writing a row through the Drizzle helper in `server/db.ts`.

The `enquiries` table stores `fullName`, `phone`, `email`, optional `company`, `improvement`, optional `enquiryType`, a required `source` defaulting to `website`, and a UTC database timestamp in `createdAt`. The table was applied through the project migration workflow and verified against `INFORMATION_SCHEMA.COLUMNS` without inserting test data.

The frontend provides required-field validation, a pending “Sending…” state, a persisted success state, and a clear error state when the database cannot be reached. The honeypot field remains available to silently reject automated submissions. Apps Script, Google Sheets, and external lead deployment are intentionally excluded by user request.

Validation coverage includes a successful procedure contract test with a mocked helper and rejection of invalid email input before the database helper is called. `pnpm test` and `pnpm check` both pass.
