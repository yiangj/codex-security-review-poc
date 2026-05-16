# Payload And Next.js Security Review Skill

Use this skill for Next.js API routes, route handlers, Payload CMS integrations, and similar JavaScript server code.

## Review Focus

- IDOR and broken object-level authorization.
- Trusting `userId`, role, tenant, or ownership from query strings.
- Missing authentication.
- Missing authorization checks.
- Unsafe secret or token logging.
- Over-broad responses.
- Missing input validation.

## Safe Patterns

- Derive identity from a trusted session.
- Check ownership or role before returning data.
- Validate route parameters and query values.
- Log event metadata without secrets.
- Return minimal response data.

## Output

Explain whether the issue is authentication, authorization, data exposure, logging, or validation related.

