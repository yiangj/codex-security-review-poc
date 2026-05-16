# Setup Guide

## Prerequisites

- Git
- A personal GitHub account
- Public GitHub repository named `codex-security-review-poc`
- Codex CLI installed locally

## Local Setup

```bash
git clone https://github.com/YOUR-USERNAME/codex-security-review-poc.git
cd codex-security-review-poc
codex
```

Use the prompts in `examples/codex-prompts/` to run local reviews.

## GitHub Setup

1. Create a public repository.
2. Push this POC content.
3. Confirm GitHub Actions are enabled.
4. Confirm CodeQL workflow is visible under Actions.
5. Confirm Dependabot can open update PRs when dependencies change.

## Run A POC Review

1. Create a branch for the test.
2. Run Codex locally with `AGENTS.md` and the relevant `.codex/skills/` file.
3. Open a pull request using `.github/pull_request_template.md`.
4. Confirm CodeQL, Markdown check, and POC validation run.
5. Record the Codex result, automated check results, documentation decision, changelog decision, and human review decision.

For intentional vulnerability testing, use the expected findings listed in `docs/TEST_PLAN.md`.

## Safety Check

Before pushing, confirm no real credentials, company code, production URLs, AWS account IDs, customer data, or Cloudflare tokens exist in the repository.

Do not connect this POC to production systems, real cloud accounts, live customer datasets, or private company repositories.
