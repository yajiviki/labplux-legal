# LabPlux Legal Portal

Standalone, GitHub Pages-ready legal portal for the LabPlux clinical laboratory appointment and operational management application.

This project is intentionally independent of the LabPlux mobile API source. It contains only static HTML, CSS, JavaScript and image assets. It has no backend, database, authentication, paid dependency or secret. Do not add credentials, patient records, API keys or private file identifiers.

## Included pages

- `index.html` — portal landing page and navigation cards.
- `privacy.html` — published Privacy Policy v1.0 with a responsive table of contents.
- `terms.html` — draft Terms and Conditions.
- `account-deletion.html` — public account and data deletion guidance. Describes the approved manual request process; it is not an automatic deletion service.
- `contact.html` — support, privacy, deletion and developer contact areas with the publisher-approved public contact.

## Central policy configuration

Update `policy-config.js` only with developer-approved display information:

- application name and tagline;
- developer or organisation name;
- support, privacy and deletion contact channels;
- policy version;
- effective date; and
- last updated date.

The pages include readable fallback text, so the legal content remains available if JavaScript is disabled. The configuration file must never contain secrets or sensitive information.

## Local review

Serve this directory with any static web server so that relative links behave as they will on GitHub Pages. For example, from this directory:

```text
python -m http.server 8080
```

Then open `http://localhost:8080/`. No build step is required. Check the pages at viewport widths of 360px, 768px and 1440px. Use a browser accessibility tree or keyboard-only navigation to check the skip link, menu, headings, links and table of contents.

## GitHub Pages deployment

The existing GitHub Pages hosting serves the approved Privacy Policy, contact and manual data-deletion guidance. Terms remain a separate draft. Review STATUS.md for the remaining implementation and app-release checks.

1. Create a new GitHub repository named `labplux-legal`.
2. Keep this project’s files at the repository root, then commit and push them to the `main` branch.
3. In GitHub, open **Settings → Pages**.
4. Select **Deploy from a branch**, choose `main`, choose the `/ (root)` directory, and save.
5. Wait for the Pages deployment and verify the landing page and every relative link.
6. Verify the public HTTPS pages, including:
   - `https://<github-username>.github.io/labplux-legal/`
   - `https://<github-username>.github.io/labplux-legal/privacy.html`
   - `https://<github-username>.github.io/labplux-legal/terms.html`
   - `https://<github-username>.github.io/labplux-legal/account-deletion.html`
7. Add the approved Privacy Policy URL to Google Play Console.
8. Update the LabPlux mobile application with the approved published URL where the application links to legal information.

`.nojekyll` is included so GitHub Pages will serve the static directory without Jekyll processing.

## Google Play Data Safety review checklist

Complete this checklist from the final mobile application and production configuration, not from the policy alone:

- [ ] Confirm the legal developer/organisation name and official support/privacy/deletion channels.
- [ ] Confirm account data collected: staff identity, account identifier, role/lab scope, phone/mobile and any other profile fields.
- [ ] Confirm patient/client data collected: name, contact details, address/area, appointment information and operational notes.
- [ ] Confirm whether requested tests, medical information, photographs, reports or other health-related data are collected.
- [ ] Confirm insurer/proposal fields and whether any financial or payment information is collected.
- [ ] Confirm device data and permissions: push token, camera, photo library, location, diagnostics, analytics and advertising identifiers.
- [ ] Confirm collection, use and transfer purposes for every data category.
- [ ] Confirm the final third-party list: PostgreSQL/Supabase hosting, Firebase Cloud Messaging, Expo services, Google Drive and any separate WhatsApp, Gmail or n8n workflows.
- [ ] Confirm whether each third party receives data, stores data, or only provides infrastructure.
- [ ] Confirm retention periods, expiry behavior, deletion behavior, backup handling and legal/operational exceptions.
- [ ] Implement and test the account/data deletion workflow, or accurately disclose the approved manual process.
- [ ] Confirm security practices declared in Play Console; this portal does not claim encryption guarantees, certifications or regulatory compliance.
- [ ] Confirm the standalone HTTPS Privacy Policy and account deletion URLs work without login and without JavaScript.
- [ ] Check that the approved Privacy Policy matches the production app. Review and approve the separately drafted Terms before relying on them.

## Evidence boundary

The initial draft was based on the accessible LabPlux API repository. It found PostgreSQL-backed authentication/session functions, appointment and client fields, FCM notification code, and a private Google Drive attachment adapter. It did not find WhatsApp, Gmail or n8n references in that repository, and it did not include the mobile client source or confirm production provider configuration. The publisher subsequently confirmed the active device/location and sharing workflows and approved the retention wording. The remaining independent release-verification checks are recorded in STATUS.md.
