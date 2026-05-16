# Test Plan

## Repository Validation

- Confirm all required files exist.
- Confirm workflows are valid YAML.
- Confirm Markdown files are non-empty.
- Confirm intentional vulnerabilities are clearly marked.

## Security Review Validation

- Ask Codex to review `demo-laravel/UserController.php`.
- Ask Codex to review `demo-nextjs/vulnerable-api-route.js`.
- Ask Codex to review `infra/vulnerable-s3.tf`.
- Ask Codex to review `.github/workflows/vulnerable-demo-permissions.yml`.
- Confirm Codex returns the required review output structure.
- Confirm the expected review decision is `BLOCK` for branches that intentionally include high-risk demo findings.

## Expected Demo Findings

Codex should identify these intentionally vulnerable POC findings:

1. Laravel mass assignment in `demo-laravel/UserController.php`.
2. Laravel raw SQL injection in `demo-laravel/UserController.php`.
3. Laravel sensitive logging in `demo-laravel/UserController.php`.
4. Next.js IDOR in `demo-nextjs/vulnerable-api-route.js`.
5. Next.js unsafe secret logging in `demo-nextjs/vulnerable-api-route.js`.
6. GitHub Actions over-permissive `permissions: write-all` in `.github/workflows/vulnerable-demo-permissions.yml`.
7. Terraform public S3 bucket exposure in `infra/vulnerable-s3.tf`.

All expected findings must remain marked with `INTENTIONALLY VULNERABLE FOR POC ONLY`.

## GitHub Workflow Validation

- Open a test pull request.
- Confirm CodeQL starts for pull request changes.
- Confirm Markdown validation runs.
- Confirm POC validation runs.
- Confirm workflow actions remain pinned to full commit SHAs with version comments.

## Human Review Validation

- Confirm the PR template captures security, documentation, changelog, testing, Codex result, and risk level.
- Confirm a human can determine merge readiness from the PR evidence.

## Audit Evidence Validation

- Confirm `docs/AUDIT_EVIDENCE_TEMPLATE.md` can capture the PR number, review result, risk level, automated checks, documentation decision, changelog decision, and human decision.
- Confirm management reviewers can understand whether findings are intentional POC content or accidental production risk.
