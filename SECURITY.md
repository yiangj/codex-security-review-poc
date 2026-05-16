# Security Policy

This repository is a public proof of concept. It is not production software.

## Public Safety Rules

Do not commit:

- Real credentials
- Real API keys
- Real customer data
- Real company-sensitive information
- Production URLs
- AWS account IDs
- Cloudflare tokens
- Private infrastructure details

## Intentional Demo Vulnerabilities

Some files intentionally contain insecure patterns for security review demonstration. These files are clearly marked with:

```text
INTENTIONALLY VULNERABLE FOR POC ONLY
```

Do not copy vulnerable examples into production applications.

## Reporting Security Issues

For this demo repository, open a GitHub issue using the security review request template when the finding is about POC content, documentation, workflow configuration, or demo risk.

Do not include secrets, credentials, customer records, private URLs, or sensitive exploit details in public issues.

If a real secret is accidentally committed, rotate or revoke it outside this repository before discussing remediation publicly.

## AI Review Limitations

Codex-assisted review can help identify risk, explain impact, and recommend fixes. It does not replace human security review, threat modeling, secure design review, dependency governance, or production monitoring.

AI review may miss context-specific authorization failures, business logic flaws, unsafe operational assumptions, or subtle data handling risks. It may also flag intentional POC content as risky, which is expected for this repository.

Human reviewers remain responsible for approval, merge, and release decisions.

## Management Review Evidence

Security review evidence should include the Codex result, risk level, findings, automated check results, documentation impact, changelog impact, and final human decision. Use `docs/AUDIT_EVIDENCE_TEMPLATE.md` for a consistent record.
