# Demo Terraform Security Review

This folder contains Terraform examples for AWS S3 security review.

`vulnerable-s3.tf` intentionally shows unsafe public bucket patterns and must not be deployed.

`secure-s3.tf` shows safer baseline controls:

- Block public access
- Server-side encryption
- Versioning
- Bucket ownership controls with ACLs disabled
