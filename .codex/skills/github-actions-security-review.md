# GitHub Actions Security Review Skill

Use this skill for GitHub Actions workflow review.

## Review Focus

- Least privilege `permissions`.
- Untrusted pull request execution.
- Unsafe use of secrets in PR workflows.
- Unpinned or risky GitHub Actions dependencies.
- Shell injection through untrusted inputs.
- Artifact upload of sensitive files.
- Excessive token permissions.

## Safe Patterns

- Set explicit minimal permissions.
- Avoid secrets in workflows triggered by untrusted forks.
- Use maintained actions pinned to full commit SHAs, with version comments for reviewability.
- Quote shell variables.
- Keep validation scripts simple and deterministic.

## Output

State whether workflow risk is acceptable for a public Free-tier POC.
