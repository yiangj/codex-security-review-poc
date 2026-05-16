# Local Security Review Prompt

Use this prompt from the repository root.

```text
Review this repository as a Security Code Review Agent.

Use AGENTS.md and .codex/skills/security-pr-review.md.

Focus on:
- Laravel-style PHP security risks
- Next.js and Payload-style security risks
- GitHub Actions workflow risk
- Terraform AWS security risk
- CodeQL and Dependabot configuration
- Documentation impact
- Changelog impact
- Audit evidence readiness

Return the required output:

Security Review Result: PASS / PASS WITH CONDITIONS / BLOCK
Risk Level: Low / Medium / High / Critical
Executive Summary
Findings
Recommended Fixes
Documentation Impact
Changelog Impact
Compliance Impact
Final Decision
```

