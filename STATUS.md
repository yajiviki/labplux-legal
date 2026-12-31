# LabPlux Legal Portal Status

Status: Draft — not approved for publication or Google Play submission.

## Completed

- [x] Created an independent `labplux-legal` static project under the workspace, separate from the LabPlux mobile API source.
- [x] Added the landing page, Privacy Policy, Terms and Conditions, account/data deletion page and contact page.
- [x] Added common policy display configuration in `policy-config.js`.
- [x] Added JavaScript-disabled fallbacks for legal content and configuration placeholders.
- [x] Added mobile-first responsive CSS, accessible headings, skip link, keyboard focus styles, responsive navigation and a responsive table of contents.
- [x] Used relative internal links and no external runtime dependencies.
- [x] Reviewed the accessible API project for authentication, PostgreSQL/Supabase references, FCM, Expo references, Google Drive attachments and the requested WhatsApp/Gmail/n8n integrations.
- [x] Avoided credentials, patient records, API keys, private file identifiers, security certifications and unsupported compliance claims.
- [x] Added `README.md`, `CHANGELOG.md`, `.nojekyll` and this status document.

## Evidence recorded from the accessible API project

- PostgreSQL access through Cloudflare Hyperdrive and documented Supabase staging/production projects is present in the deployment path.
- The API uses PostgreSQL-backed `mobile_auth` / `mobile_staging_auth` functions and server-side sessions. A Supabase Auth SDK integration was not found in the inspected API.
- FCM sender code, device-token routes and appointment notification records are present, but environment credentials and final production activation remain deployment-controlled.
- A backend-only private Google Drive adapter and protected image/PDF attachment routes are present. The project documentation describes a 30-day attachment expiry timestamp but states that cleanup is deferred; this is not presented as a confirmed deletion guarantee.
- Expo/EAS configuration and mobile integration documentation are referenced, but the mobile client source and any Expo-hosted data processing were not available in this repository.
- No WhatsApp, Gmail or n8n references were found in the inspected API repository. They are not disclosed as active integrations.

## Pending developer confirmations

- [ ] Legal developer or organisation name and address.
- [ ] Official general support channel.
- [ ] Official privacy contact channel.
- [ ] Official account deletion channel.
- [ ] Policy effective date and final version.
- [ ] Approved LabPlux logo asset. No approved logo image was present in the accessible repository; the portal currently uses a simple navy/teal typographic mark plus `assets/images/logo.png` / `logo.svg` as temporary visual treatments.
- [ ] Final production database/provider identity and whether Supabase Authentication is used anywhere in the mobile or web deployment.
- [ ] Final Expo services, mobile permissions, analytics and diagnostics inventory.
- [ ] Whether Google Drive is enabled in production, the relevant provider/processor identity, and actual attachment deletion/retention behavior.
- [ ] Any separate WhatsApp, Gmail or n8n workflows outside the inspected API repository.
- [ ] Data controller/processor responsibilities, applicable jurisdiction and required user-rights language.
- [ ] Retention periods for account, appointment, patient/client, notification, attachment, audit and backup data.
- [ ] Minor patient/guardian handling process.
- [ ] Final Terms review, including governing law, liability, dispute language and service commitments.

## Publication blockers

The following must be resolved before deployment or using a portal URL in Google Play Console:

1. Official developer identity and all contact channels are missing.
2. Effective date and final policy version are not approved.
3. Production data processors, mobile permissions and third-party workflows are not fully confirmed.
4. Account and data deletion is not implemented as a confirmed backend/mobile workflow, and its manual processing period is unknown.
5. Retention and deletion rules, including attachment cleanup and backup handling, are not approved.
6. The approved LabPlux logo asset is not available in the inspected project.
7. Legal review of the Privacy Policy and Terms is pending.

## Testing results

- [x] Static source review completed against the accessible API repository.
- [x] Internal links are written as relative `.html` paths in the static source.
- [x] All 13 required project deliverables are present; five HTML pages were checked for broken local references.
- [x] `policy-config.js` and `assets/js/main.js` pass JavaScript syntax checks.
- [x] Credential-pattern scan found no API keys, private keys, JWT-like tokens or database URLs in the portal source.
- [x] Legal pages include static content that does not depend on JavaScript.
- [x] CSS includes responsive breakpoints for approximately 360px, 768px and 1440px layouts.
- [ ] Browser rendering and keyboard/accessibility review at 360px, 768px and 1440px — attempted, but the available browser could not reach the workspace-hosted local server; complete this check from a local browser or after a preview deployment.
- [ ] JavaScript console-error check in a browser — pending the same browser-accessible preview.
- [ ] Link crawl against the final GitHub Pages URL — pending deployment; do not deploy until blockers are resolved.

## Deployment status

Not deployed. The repository has not been published and no Google Play Console URL has been changed.

## Mobile application integration requirements

After approval and deployment:

- Set the mobile application’s Privacy Policy link to the public HTTPS `privacy.html` URL.
- Link the independently accessible `account-deletion.html` page from the app/store listing as required by the approved account-deletion design.
- Keep the website URL and mobile application version aligned with the approved policy version.
- Re-run the Data Safety review whenever data categories, providers, permissions, retention or deletion behavior changes.
