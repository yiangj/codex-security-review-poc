# Security PR Review Skill

Use this skill for broad pull request security review.

## Checklist

- Read `AGENTS.md`.
- Inspect changed files and identify security-relevant behavior.
- Check application code, workflows, infrastructure, docs, and changelog.
- Identify whether vulnerable demo files remain clearly marked.
- Check for real secrets or sensitive public data.
- Confirm the PR template contains review evidence.

## Output

Return the required `AGENTS.md` review structure.

## Decision Guidance

- `PASS`: no material security or process gaps remain.
- `PASS WITH CONDITIONS`: only low-risk follow-up remains.
- `BLOCK`: exploitable risk, unsafe public data, missing required evidence, or unclear human decision ownership remains.

