# Free Tier Limitations

This POC is designed for a personal GitHub Free-tier public repository.

## Included

- Public repository
- Pull requests
- GitHub Actions for public repositories
- CodeQL workflow
- Dependabot version updates
- Issue and PR templates

## Governance Controls

- GitHub Actions workflows use least-privilege permissions.
- GitHub-owned workflow actions are pinned to full commit SHAs with version comments.
- Dependabot remains enabled for GitHub Actions, npm, and Composer updates.

## Not Included

- Paid GitHub Advanced Security for private repositories
- Enterprise policy enforcement
- Required security reviewers
- Environment protection rules for production deployments
- Private vulnerability reporting workflows
- Commercial SAST or DAST services

## POC Assumption

Human convention and visible review evidence are used where paid enforcement features would normally be used in mature production environments.

## Management Implication

This POC demonstrates process discipline, not enterprise enforcement. For a public Free-tier repository, the primary controls are transparent pull requests, clear documentation, automated checks, Codex-assisted analysis, and accountable human review.
