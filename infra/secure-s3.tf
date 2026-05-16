# Secure S3 baseline example for a sanitized public POC.

resource "aws_s3_bucket" "private_demo_bucket" {
  bucket = "codex-security-review-poc-private-demo-bucket"
}

resource "aws_s3_bucket_ownership_controls" "private_demo_bucket" {
  bucket = aws_s3_bucket.private_demo_bucket.id

  rule {
    object_ownership = "BucketOwnerEnforced"
  }
}

resource "aws_s3_bucket_public_access_block" "private_demo_bucket" {
  bucket = aws_s3_bucket.private_demo_bucket.id

  block_public_acls       = true
  block_public_policy     = true
  ignore_public_acls      = true
  restrict_public_buckets = true
}

resource "aws_s3_bucket_versioning" "private_demo_bucket" {
  bucket = aws_s3_bucket.private_demo_bucket.id

  versioning_configuration {
    status = "Enabled"
  }
}

resource "aws_s3_bucket_server_side_encryption_configuration" "private_demo_bucket" {
  bucket = aws_s3_bucket.private_demo_bucket.id

  rule {
    apply_server_side_encryption_by_default {
      sse_algorithm = "AES256"
    }
  }
}
