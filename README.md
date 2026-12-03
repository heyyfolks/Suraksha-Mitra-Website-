# Suraksha Mitra Insurance Services

Existing GitHub Pages website and owner editor for Suraksha Mitra.

- Live website: https://heyyfolks.github.io/Suraksha-Mitra-Website-/index.html
- Owner editor: https://heyyfolks.github.io/Suraksha-Mitra-Website-/admin/
- Repository: https://github.com/heyyfolks/Suraksha-Mitra-Website-

## Important security guidance for the owner editor

The editor uses a GitHub Personal Access Token to update `content.json`. The editor now keeps the token in **sessionStorage** for the current browser tab/session rather than persistent localStorage. Disconnect when finished, and close the tab when done.

For a new token, use a **fine-grained personal access token** restricted to this repository only, with **Contents: Read and write** permission. Set an expiry date. Never share the token in WhatsApp, email, screenshots, or with customers. If a token may have been exposed, revoke it in GitHub Settings and create a new one.

This browser-based editor still holds a powerful credential while the session is active. Use it only on a trusted, updated device. A server-side authenticated editor would be stronger security for a future phase.

## Website files

- `index.html`: Homepage structure
- `content.json`: Business information and page content
- `css/style.css`: Design system and responsive styling
- `js/main.js`: Homepage rendering and interactions
- `admin/`: Visual content editor
- `privacy.html`, `terms.html`, `disclaimer.html`: Legal information

## Publishing changes

The website is published through GitHub Pages from the repository's main branch. Changes merged into `main` are published automatically after GitHub Pages rebuilds.

## Accuracy and compliance

Only publish customer reviews, ratings, awards, customer counts, insurer appointments, agent codes, product claims and performance figures that are genuine and can be substantiated. The advisor has stated 15 years' experience and relationships with LIC, TATA AIG General Insurance and Star Health; verify current appointment and product authorisation before solicitation.

LIC insurance policies are not mutual fund SIPs. Do not describe an LIC insurance policy as a mutual fund SIP. Any mutual fund distribution activity requires the appropriate registration and authorisation.

Policy issuance, underwriting, premiums, benefits, exclusions and claim decisions are subject to the insurer and official policy wording. Do not promise a ₹1 crore cover, guaranteed claim settlement or specific returns.
