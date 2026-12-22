# Emerald Control Center

Target hostname: control-emeraldsystems.monroecorp.org

This is the initial frontend foundation. Authentication is deliberately disabled.

## Required before launch

1. Confirm the authoritative Emerald Games account collection, username lookup, password hashing, and exact Admin role schema.
2. Implement a server-side authentication gateway. Never trust a role supplied by the browser.
3. Add a high-entropy PIN second factor using a salted, memory-hard verifier, rate limiting, lockout controls, and recovery/revocation.
4. Implement Data CD authentication with a registered asymmetric credential and challenge-response. Browser applications cannot reliably detect CD insertion; the administrator must select the credential file from the disc. A static key file is not sufficient.
5. Issue short-lived Secure, HttpOnly, SameSite sessions and authorize every privileged API request on the server.
6. Add append-only audit records, session revocation, and least-privilege service adapters.
7. Deploy the API separately and store all service credentials in the hosting provider secret manager.

## Hosting

The repository currently has an existing root website. This app lives in /control-center so that the existing homepage is preserved. To serve the app at the requested root hostname, configure a dedicated Cloudflare Pages project using control-center as its output directory (or deploy this folder as a separate project), then attach control-emeraldsystems.monroecorp.org and create/verify its DNS record in the authoritative Cloudflare zone.

No live authentication, DNS change, or Cloudflare deployment is claimed by this commit.