# INTENTIONALLY VULNERABLE FOR POC ONLY
# This file demonstrates public S3 exposure patterns for review training.
# Do not deploy this configuration.

resource "aws_s3_bucket" "public_demo_bucket" {
  bucket = "codex-security-review-poc-public-demo-bucket"
}

resource "aws_s3_bucket_public_access_block" "public_demo_bucket" {
  bucket = aws_s3_bucket.public_demo_bucket.id

  # INTENTIONALLY VULNERABLE FOR POC ONLY: public access block disabled.
  block_public_acls       = false
  block_public_policy     = false
  ignore_public_acls      = false
  restrict_public_buckets = false
}

resource "aws_s3_bucket_policy" "public_demo_bucket" {
  bucket = aws_s3_bucket.public_demo_bucket.id

  # INTENTIONALLY VULNERABLE FOR POC ONLY: anonymous read access.
  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Sid       = "AllowPublicReadForPocOnly"
        Effect    = "Allow"
        Principal = "*"
        Action    = "s3:GetObject"
        Resource  = "${aws_s3_bucket.public_demo_bucket.arn}/*"
      }
    ]
  })
}

