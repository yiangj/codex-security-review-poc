# Security Review Process

## Step 1: Local Review

Run Codex locally before opening a pull request. Use `AGENTS.md` and the relevant skill file.

## Step 2: Pull Request Review

Open a pull request using `.github/pull_request_template.md`. Include the Codex review result and risk level.

## Step 3: Automated Checks

GitHub Actions runs CodeQL, Markdown validation, and required file checks.

## Step 4: Documentation And Changelog Review

Codex and the human reviewer check whether the branch updates relevant documentation and `CHANGELOG.md`. Missing documentation or changelog evidence can block a meaningful PR.

## Step 5: Human Review

A human reviewer checks the Codex output, automated check results, documentation impact, changelog impact, and test evidence.

## Step 6: Audit Evidence

For management review, capture the PR, Codex review result, risk level, findings, automated checks, documentation decision, changelog decision, and final reviewer decision.

## Step 7: Merge Decision

The reviewer decides whether to merge, request changes, or close the PR.

## Blocking Conditions

Block a PR when it includes:

- Unreviewed secrets
- Unsafe public cloud exposure
- Missing authorization for sensitive objects
- Unsafe workflow permissions
- Unpinned GitHub Actions dependencies without a documented exception
- Missing changelog for meaningful changes
- Missing documentation for process or behavior changes
- Ambiguous ownership of security risk

## AI Review Limitations

Codex review supports human decision-making but does not replace human security approval. Reviewers must verify business logic, access control assumptions, data sensitivity, and operational context.
