# Sample Security Review Report

Security Review Result: BLOCK

Risk Level: High

## Executive Summary

The reviewed demo branch introduces an API route that trusts a `userId` query parameter and returns user records without authentication or ownership checks. This is a likely IDOR pattern. The file is marked as intentionally vulnerable for POC use, so it is acceptable only as a demo artifact and must not be represented as production-safe code.

## Findings

1. High: Laravel mass assignment in `demo-laravel/UserController.php`.
2. High: Laravel raw SQL injection in `demo-laravel/UserController.php`.
3. Medium: Laravel sensitive request logging in `demo-laravel/UserController.php`.
4. High: Possible IDOR in `demo-nextjs/vulnerable-api-route.js`.
5. Medium: Authorization header is logged and may expose secrets in `demo-nextjs/vulnerable-api-route.js`.
6. Medium: GitHub Actions workflow uses `permissions: write-all` in `.github/workflows/vulnerable-demo-permissions.yml`.
7. High: Terraform public S3 bucket exposure in `infra/vulnerable-s3.tf`.

## Recommended Fixes

- Use authenticated session identity instead of query-string identity.
- Add ownership or role checks before returning records.
- Remove secret-bearing headers from logs.
- Replace mass assignment with validated allowlisted fields.
- Replace raw SQL interpolation with query builder or parameterized queries.
- Replace `permissions: write-all` with explicit least-privilege permissions.
- Block S3 public access, enable encryption, and use private ownership controls.
- Keep vulnerable examples marked with `INTENTIONALLY VULNERABLE FOR POC ONLY`.

## Documentation Impact

Documentation must explain that the vulnerable files are educational only and point to the secure examples.

## Changelog Impact

Add an `[Unreleased]` security or documentation note if the demo behavior changes.

## Compliance Impact

The issue demonstrates access control review evidence. It does not contain real customer data or production identifiers.

## Final Decision

Block if proposed as production code. Accept only if clearly scoped as intentional POC training content.
