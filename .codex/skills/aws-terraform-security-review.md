# AWS Terraform Security Review Skill

Use this skill for Terraform and AWS examples.

## Review Focus

- Public S3 bucket exposure.
- Missing block public access configuration.
- Missing encryption.
- Missing versioning.
- Unsafe ACLs.
- Hard-coded account identifiers.
- Production-like names or URLs.

## Safe Patterns

- Block all public access.
- Enable server-side encryption.
- Enable versioning where appropriate.
- Prefer private ownership controls.
- Use sanitized demo names.

## Output

Separate intentional POC vulnerabilities from accidental deployable risk.

