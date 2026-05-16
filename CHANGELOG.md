# Changelog

All notable changes to this project are documented in this file.

This project follows the spirit of [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and uses semantic, human-readable release notes.

Every meaningful pull request must update `CHANGELOG.md` unless the PR is explicitly labeled or documented as having no user, security, process, documentation, or operational impact.

## [Unreleased]

### Added

- Manual-only GitHub Actions vulnerable permissions demo for Codex review testing.
- Public Free-tier POC structure for a Codex Security Code Review Agent.
- Demo Laravel-style PHP vulnerable and secure examples.
- Demo Next.js/Payload-style vulnerable and secure examples.
- Demo Terraform AWS S3 vulnerable and secure examples.
- CodeQL, markdown validation, POC validation, and Dependabot configuration.
- Codex instructions and reusable security review skills.
- Security review, documentation, changelog, audit evidence, and POC result examples.

### Changed

- Established a human-reviewed pull request workflow for security review decisions.
- Hardened GitHub Actions examples by pinning GitHub-owned actions to full commit SHAs with version comments.
- Clarified the secure Terraform S3 example by relying on bucket ownership controls instead of an ACL resource.

### Fixed

- Added a clear file-level vulnerability warning to the Laravel-style vulnerable controller.
- Removed the confusing ACL resource from the secure S3 Terraform example.

### Security

- Added intentionally vulnerable examples for educational review only.
- Added safe comparison examples for remediation guidance.
- Added public repository safety rules prohibiting real credentials, customer data, production URLs, AWS account IDs, and Cloudflare tokens.
- Documented expected Codex findings for Laravel mass assignment, raw SQL injection, sensitive logging, Next.js IDOR, unsafe secret logging, over-permissive workflow permissions, and public S3 exposure.
- Strengthened GitHub Actions supply-chain posture with full commit SHA pinning.

### Documentation

- Added setup, architecture, process, test plan, success criteria, and audit evidence documentation.
- Documented GitHub Actions SHA pinning as part of the Free-tier governance model.
- Expanded management-facing documentation for the Codex, CodeQL, Dependabot, pull request, changelog, audit evidence, and human review workflow.
- Added a management-ready sample POC results report covering objectives, controls, findings, limitations, risks, recommendations, and next steps.

## [0.1.0] - 2026-05-16

### Added

- Initial POC content for `codex-security-review-poc`.
