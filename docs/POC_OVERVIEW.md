# POC Overview

This proof of concept demonstrates how Codex can assist with security review in a public GitHub Free-tier repository.

The repository includes intentionally vulnerable examples, secure comparison examples, review instructions, reusable review skills, GitHub Actions workflows, Dependabot configuration, and sample audit evidence.

## Review Domains

- Laravel-style PHP application code
- Next.js and Payload-style API code
- GitHub Actions workflows
- Terraform AWS infrastructure code
- Documentation and changelog completeness
- Audit evidence readiness

## Operating Model

Codex provides structured security review output. CodeQL and simple validation workflows provide automated checks. Dependabot raises dependency update PRs. Human reviewers make final merge decisions.

## End-To-End Governance

The POC uses a layered review model:

- Codex reviews intent, vulnerabilities, production risk, documentation impact, changelog impact, and audit evidence.
- CodeQL scans supported code paths for known classes of code-level security issues.
- Dependabot keeps supported package ecosystems visible through update pull requests.
- Pull requests centralize discussion, review evidence, and merge decisions.
- Documentation and changelog updates keep the process understandable for future reviewers.
- Human reviewers decide whether the evidence is sufficient to merge.

## Intentional Vulnerability Testing

The repository includes demo-only vulnerable files so reviewers can verify that Codex detects high-risk patterns. These examples are marked `INTENTIONALLY VULNERABLE FOR POC ONLY` and must not be deployed.
