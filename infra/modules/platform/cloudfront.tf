# Rydex Cloudfront component.

data "aws_ec2_managed_prefix_list" "cloudfront_origin" {
  count = var.config.enable_cloudfront ? 1 : 0
  name  = "com.amazonaws.global.cloudfront.origin-facing"
}

resource "aws_cloudfront_distribution" "main" {
  count = var.config.enable_cloudfront ? 1 : 0

  enabled             = true
  comment             = "${local.name} edge distribution"
  price_class         = "PriceClass_100"
  is_ipv6_enabled     = true
  aliases             = var.config.route53_record_name != "" ? [var.config.route53_record_name] : []
  origin {
    domain_name = aws_lb.main.dns_name
    origin_id   = "${local.name}-alb-origin"
    custom_header {
      name  = "X-Rydex-Origin-Verify"
      value = var.cloudfront_origin_header_secret
    }
    custom_origin_config {
      http_port              = 80
      https_port             = 443
      origin_protocol_policy = "http-only"
      origin_ssl_protocols   = ["TLSv1.2"]
      origin_read_timeout    = 60
      origin_keepalive_timeout = 60
    }
  }
  dynamic "origin" {
    for_each = var.config.enable_cloudfront ? [1] : []
    content {
      domain_name              = aws_s3_bucket.frontend_assets[0].bucket_regional_domain_name
      origin_id                = "${local.name}-next-static"
      origin_access_control_id = aws_cloudfront_origin_access_control.static[0].id
      s3_origin_config {
        origin_access_identity = ""
      }
    }
  }
  default_cache_behavior {
    target_origin_id       = "${local.name}-alb-origin"
    viewer_protocol_policy = "redirect-to-https"
    allowed_methods        = ["DELETE", "GET", "HEAD", "OPTIONS", "PATCH", "POST", "PUT"]
    cached_methods         = ["GET", "HEAD"]
    compress               = true
    cache_policy_id          = "4135ea2d-6df8-44a3-9df3-4b5a0a9a9f8f"
    origin_request_policy_id = "b689b0a8-53d0-40ab-baf2-68738e2966ac"
  }
  ordered_cache_behavior {
    path_pattern           = "/api/*"
    target_origin_id       = "${local.name}-alb-origin"
    viewer_protocol_policy = "redirect-to-https"
    allowed_methods        = ["DELETE", "GET", "HEAD", "OPTIONS", "PATCH", "POST", "PUT"]
    cached_methods         = ["GET", "HEAD"]
    compress               = true
    cache_policy_id          = "4135ea2d-6df8-44a3-9df3-4b5a0a9a9f8f"
    origin_request_policy_id = "b689b0a8-53d0-40ab-baf2-68738e2966ac"
  }
  ordered_cache_behavior {
    path_pattern           = "/socket.io/*"
    target_origin_id       = "${local.name}-alb-origin"
    viewer_protocol_policy = "https-only"
    allowed_methods        = ["DELETE", "GET", "HEAD", "OPTIONS", "PATCH", "POST", "PUT"]
    cached_methods         = ["GET", "HEAD"]
    compress               = false
    cache_policy_id          = "4135ea2d-6df8-44a3-9df3-4b5a0a9a9f8f"
    origin_request_policy_id = "b689b0a8-53d0-40ab-baf2-68738e2966ac"
  }
  dynamic "ordered_cache_behavior" {
    for_each = var.config.enable_cloudfront ? [1] : []
    content {
      path_pattern           = "/_next/static/*"
      target_origin_id       = "${local.name}-next-static"
      viewer_protocol_policy = "redirect-to-https"
      allowed_methods        = ["GET", "HEAD", "OPTIONS"]
      cached_methods         = ["GET", "HEAD"]
      compress               = true
      cache_policy_id        = "658327ea-f89d-4fab-a63d-7e88639e58f6"
    }
  }
  restrictions { geo_restriction { restriction_type = "none" } }
  web_acl_id = var.config.enable_cloudfront ? aws_wafv2_web_acl.cloudfront[0].arn : null
  dynamic "viewer_certificate" {
    for_each = var.config.route53_record_name == "" ? [1] : []
    content {
      cloudfront_default_certificate = true
    }
  }
  dynamic "viewer_certificate" {
    for_each = var.config.route53_record_name != "" ? [1] : []
    content {
      acm_certificate_arn      = var.config.cloudfront_certificate_arn
      ssl_support_method       = "sni-only"
      minimum_protocol_version = "TLSv1.2_2021"
    }
  }
  tags = { Name = "${local.name}-cloudfront" }
}

resource "aws_cloudfront_origin_access_control" "static" {
  count                             = var.config.enable_cloudfront ? 1 : 0
  name                              = "${local.name}-next-static-oac"
  description                       = "Private access from CloudFront to Next.js build assets."
  origin_access_control_origin_type = "s3"
  signing_behavior                  = "always"
  signing_protocol                  = "sigv4"
}

resource "aws_s3_bucket" "frontend_assets" {
  count         = var.config.enable_cloudfront ? 1 : 0
  bucket        = "${local.name}-${data.aws_caller_identity.current.account_id}-web-assets"
  force_destroy = var.config.environment != "prod"
  tags          = { Name = "${local.name}-web-assets" }
}

resource "aws_s3_bucket_public_access_block" "frontend_assets" {
  count                   = var.config.enable_cloudfront ? 1 : 0
  bucket                  = aws_s3_bucket.frontend_assets[0].id
  block_public_acls       = true
  block_public_policy     = true
  ignore_public_acls      = true
  restrict_public_buckets = true
}

resource "aws_s3_bucket_ownership_controls" "frontend_assets" {
  count  = var.config.enable_cloudfront ? 1 : 0
  bucket = aws_s3_bucket.frontend_assets[0].id
  rule {
    object_ownership = "BucketOwnerEnforced"
  }
}

resource "aws_s3_bucket_server_side_encryption_configuration" "frontend_assets" {
  count  = var.config.enable_cloudfront ? 1 : 0
  bucket = aws_s3_bucket.frontend_assets[0].id
  rule {
    apply_server_side_encryption_by_default { sse_algorithm = "AES256" }
  }
}

resource "aws_s3_bucket_versioning" "frontend_assets" {
  count  = var.config.enable_cloudfront ? 1 : 0
  bucket = aws_s3_bucket.frontend_assets[0].id
  versioning_configuration {
    status = "Enabled"
  }
}

resource "aws_s3_bucket_lifecycle_configuration" "frontend_assets" {
  count  = var.config.enable_cloudfront ? 1 : 0
  bucket = aws_s3_bucket.frontend_assets[0].id
  rule {
    id     = "expire-old-static-asset-versions"
    status = "Enabled"
    filter {}
    noncurrent_version_expiration {
      noncurrent_days = 90
    }
  }
}

resource "aws_s3_bucket_policy" "frontend_assets" {
  count  = var.config.enable_cloudfront ? 1 : 0
  bucket = aws_s3_bucket.frontend_assets[0].id
  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [{
      Sid       = "AllowCloudFrontReadOnly"
      Effect    = "Allow"
      Principal = { Service = "cloudfront.amazonaws.com" }
      Action    = ["s3:GetObject"]
      Resource  = "${aws_s3_bucket.frontend_assets[0].arn}/*"
      Condition = { StringEquals = { "AWS:SourceArn" = aws_cloudfront_distribution.main[0].arn } }
    }]
  })
}

