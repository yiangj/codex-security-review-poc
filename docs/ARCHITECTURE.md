# Architecture

The POC models a lightweight secure SDLC review flow using public GitHub Free-tier features.

```text
Developer
    |
    v
Local Codex Review
    |
    v
GitHub Pull Request
    |
    v
CodeQL
    |
    v
Dependabot
    |
    v
Documentation/Changelog Check
    |
    v
Human Review
    |
    v
Merge Decision
```

## Components

- `AGENTS.md` defines the primary Codex behavior and output contract.
- `.codex/skills/` contains reusable review checklists.
- `.github/workflows/codeql.yml` runs CodeQL for JavaScript/TypeScript and PHP.
- `.github/workflows/markdown-check.yml` validates Markdown files with bash.
- `.github/workflows/poc-validation.yml` checks required POC files.
- `.github/dependabot.yml` enables dependency update monitoring.
- `examples/sample-reports/` shows expected review evidence.

## Responsibility Model

- Developer: prepares the branch, runs local Codex review, updates documentation and changelog.
- Codex: provides structured security analysis and recommended decision.
- GitHub Actions: runs free automated checks.
- Dependabot: proposes dependency update pull requests.
- Human reviewer: validates evidence, accepts residual risk, and makes the merge decision.

## Audit Trail

The audit trail is intentionally lightweight for a public Free-tier repository. The pull request, Codex review output, workflow results, changelog entry, and audit evidence template together provide management-visible review evidence.
