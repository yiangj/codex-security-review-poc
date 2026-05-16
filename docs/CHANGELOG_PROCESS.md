# Changelog Process

Every meaningful pull request must update `CHANGELOG.md`.

## When To Update

Update the changelog for:

- Security-relevant changes
- Workflow changes
- Documentation process changes
- Demo code changes
- Infrastructure examples
- Review instructions or skills

## Entry Sections

Use these sections under `[Unreleased]`:

- `Added` for new examples, workflows, prompts, templates, or process artifacts.
- `Changed` for behavior, workflow, or governance changes.
- `Fixed` for corrections to existing examples, docs, or configuration.
- `Security` for security-relevant controls, risks, review findings, and mitigations.
- `Documentation` for README, docs, changelog process, setup, audit, or review guidance updates.

## When An Update May Be Skipped

A changelog update may be skipped for typo-only changes if the pull request clearly states there is no user, security, process, documentation, or operational impact.

## Required Review

Codex must identify whether a changelog update is required and include that decision under `Changelog Impact`.
