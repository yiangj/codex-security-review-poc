# Contributing

Thank you for helping improve this public security review POC.

## Branch Creation

Create a branch from `main`:

```bash
git checkout main
git pull
git checkout -b codex/short-description
```

## Before Opening A Pull Request

Run a local Codex review using `AGENTS.md` and the relevant skill in `.codex/skills/`.

Check:

- Security impact
- Documentation impact
- Changelog impact
- Test evidence
- Public repository safety

For intentionally vulnerable POC test branches, clearly state that the expected Codex result is `BLOCK` and that the branch is for review validation only.

## Pull Request Requirements

Every meaningful PR must:

- Use `.github/pull_request_template.md`
- Include the Codex review result
- Include risk level
- Update documentation when behavior or process changes
- Update `CHANGELOG.md` when meaningful behavior, security, process, or documentation changes occur
- Explain testing or validation performed

## Human Approval Requirement

Codex may recommend `PASS`, `PASS WITH CONDITIONS`, or `BLOCK`, but Codex does not approve or merge pull requests. A human reviewer must make the final merge decision.

Human reviewers should verify CodeQL status, Dependabot impact, documentation updates, changelog entries, and audit evidence before merging.

## Public Repository Hygiene

Do not add real secrets, customer data, production URLs, AWS account IDs, Cloudflare tokens, or company-sensitive information.
