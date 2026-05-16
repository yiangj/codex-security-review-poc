# codex-security-review-poc

Public GitHub Free-tier proof of concept showing how Codex can support security code review for pull requests.

This repository is intentionally sanitized. It contains original demo code, intentionally vulnerable examples, safe comparison examples, GitHub Actions workflows, review instructions, reusable Codex skills, and sample audit artifacts. It does not contain real company code, production URLs, credentials, customer data, AWS account IDs, or Cloudflare tokens.

## What This POC Is

`codex-security-review-poc` demonstrates a lightweight secure SDLC workflow where Codex acts as a Security Code Review Agent before and during pull request review.

The POC covers:

- Laravel-style PHP security review
- Next.js and Payload-style API security review
- GitHub Actions workflow security review
- Terraform and AWS security review
- CodeQL scanning for a public repository
- Dependabot dependency monitoring
- Documentation and changelog checks
- Audit evidence capture
- Human review and merge decisions

## Why It Exists

Small teams often need repeatable security review without paid platform features or private enterprise tooling. This POC shows a practical public-repository pattern using GitHub Free-tier features and Codex-assisted review.

Codex is used to help reviewers find risky code patterns, explain production impact, recommend fixes, identify documentation updates, and confirm changelog requirements. Human reviewers remain responsible for final approval and merge decisions.

## How Codex Is Used

Codex reviews pull request changes against the instructions in `AGENTS.md` and the reusable review skills in `.codex/skills/`.

Codex must report:

- `Security Review Result: PASS / PASS WITH CONDITIONS / BLOCK`
- `Risk Level: Low / Medium / High / Critical`
- Executive summary
- Findings
- Recommended fixes
- Documentation impact
- Changelog impact
- Compliance impact
- Final decision

Codex must not approve, merge, deploy, access secrets, or recommend paid GitHub features for this POC.

## Free GitHub Features Used

This POC uses public GitHub Free-tier capabilities:

- Public repository
- Pull requests
- Branch protection by human convention
- GitHub Actions for public repositories
- CodeQL code scanning workflow
- Dependabot version updates
- Issue templates
- Pull request template
- Markdown and repository validation workflows

## Review Flow

1. A developer creates a feature branch.
2. The developer runs a local Codex security review.
3. The developer opens a pull request.
4. GitHub Actions runs CodeQL and repository validation.
5. Dependabot monitors supported package ecosystems.
6. Codex reviews security, documentation, changelog, and compliance impact.
7. A human reviewer makes the final merge decision.

## How The Controls Work Together

Codex, CodeQL, Dependabot, pull requests, documentation, changelog entries, and human review each cover a different part of the review process.

- Codex provides contextual security review, production risk analysis, documentation impact, changelog impact, and audit-ready summaries.
- CodeQL provides automated code scanning for supported languages in pull requests and pushes to `main`.
- Dependabot raises dependency update pull requests for npm, Composer, and GitHub Actions.
- Pull requests collect the security review result, risk level, testing notes, documentation impact, and reviewer decision.
- Documentation explains the process so reviewers can apply it consistently.
- `CHANGELOG.md` records meaningful changes for management and audit review.
- Human reviewers retain final approval and merge authority.

## Run A Local Codex Review

From the repository root:

```bash
codex
```

Then use:

```text
Review this repository as a Security Code Review Agent using AGENTS.md and .codex/skills/security-pr-review.md. Focus on vulnerabilities, production risk, compliance impact, documentation impact, and changelog impact. Return the required Security Review Result format.
```

For a narrower review:

```text
Review demo-nextjs/vulnerable-api-route.js using .codex/skills/payload-nextjs-security-review.md. Identify IDOR, authorization, logging, and data exposure risks.
```

## Test Intentionally Vulnerable Examples

The vulnerable examples are intentionally unsafe and exist only to test review behavior. They are marked with `INTENTIONALLY VULNERABLE FOR POC ONLY`.

Expected review findings include:

- Laravel mass assignment, raw SQL injection, and sensitive logging in `demo-laravel/UserController.php`.
- Next.js IDOR and unsafe authorization header logging in `demo-nextjs/vulnerable-api-route.js`.
- Over-permissive GitHub Actions permissions in `.github/workflows/vulnerable-demo-permissions.yml`.
- Public S3 bucket exposure in `infra/vulnerable-s3.tf`.

When testing these examples, the expected Codex decision is usually `BLOCK` because the branch intentionally contains high-risk patterns.

## Management And Audit Evidence

For management review, capture:

- Pull request title, author, reviewer, and date.
- Codex review result and risk level.
- CodeQL, Markdown check, and POC validation results.
- Dependabot impact.
- Documentation and changelog decisions.
- Final human review decision and any conditions.

Use `docs/AUDIT_EVIDENCE_TEMPLATE.md` as the evidence format.

## Create A Test PR

```bash
git checkout -b codex/test-security-review
echo "# Test note" >> docs/TEST_PLAN.md
git add docs/TEST_PLAN.md
git commit -m "docs: test security review workflow"
git push -u origin codex/test-security-review
```

Open a pull request with the repository PR template and include the local Codex review result.

## What Success Looks Like

The POC is successful when:

- CodeQL runs on pull requests and pushes to `main`.
- Dependabot is configured for npm, Composer, and GitHub Actions.
- Pull requests include security, documentation, changelog, and testing sections.
- Codex produces structured security review output.
- Human reviewers can make a clear merge decision from the evidence.
- Intentional vulnerabilities remain clearly marked as demo-only.

## Out Of Scope

This POC does not include:

- Production deployment
- Real application secrets
- Real customer data
- Private company code
- Paid GitHub features
- Automated merge approval by AI
- Runtime cloud scanning
- Live AWS or Cloudflare integrations
- Replacement of human security review

AI-assisted review can miss vulnerabilities, misunderstand intent, or overstate risk. Treat Codex output as decision support, not approval authority.

## Repository Map

- `demo-laravel/` contains vulnerable and secure PHP examples.
- `demo-nextjs/` contains vulnerable and secure API route examples.
- `infra/` contains vulnerable and secure Terraform S3 examples.
- `.codex/` contains agent instructions and reusable review skills.
- `.github/` contains public Free-tier workflows and templates.
- `examples/` contains ready-to-use prompts and sample review evidence.
