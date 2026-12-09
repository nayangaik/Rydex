# CloudFront edge WAF. CLOUDFRONT-scope ACLs and their log group live in us-east-1.
resource "aws_wafv2_web_acl" "cloudfront" {
  provider = aws.use1
  count    = var.config.enable_cloudfront ? 1 : 0

  name        = var.config.waf_web_acl_name
  description = "Rydex edge protections for malicious inputs, bots, request shape, and abuse rates."
  scope       = "CLOUDFRONT"

  default_action { allow {} }

  association_config {
    request_body {
      cloudfront {
        default_size_inspection_limit = "KB_16"
      }
    }
  }

  challenge_config {
    immunity_time_property {
      immunity_time = 300
    }
  }

  captcha_config {
    immunity_time_property {
      immunity_time = 300
    }
  }

  data_protection_config {
    data_protection {
      action = "SUBSTITUTION"
      field { field_type = "BODY" }
    }
    data_protection {
      action = "SUBSTITUTION"
      field {
        field_type = "SINGLE_HEADER"
        field_keys = ["authorization", "cookie", "set-cookie"]
      }
    }
    data_protection {
      action = "SUBSTITUTION"
      field { field_type = "QUERY_STRING" }
    }
  }

  visibility_config {
    cloudwatch_metrics_enabled = true
    metric_name                = "${local.name}-edge-waf"
    sampled_requests_enabled   = true
  }

  # 1. Known malicious source IPs: enforce the AWS managed action.
  rule {
    name     = "AmazonIpReputation"
    priority = 1
    override_action { none {} }
    statement {
      managed_rule_group_statement {
        name        = "AWSManagedRulesAmazonIpReputationList"
        vendor_name = "AWS"
      }
    }
    visibility_config {
      cloudwatch_metrics_enabled = true
      metric_name                = "${local.name}-ip-reputation"
      sampled_requests_enabled   = true
    }
  }

  # 2. Anonymous IPs are observed first so VPN false positives can be reviewed.
  rule {
    name     = "AnonymousIpObservation"
    priority = 2
    override_action { count {} }
    statement {
      managed_rule_group_statement {
        name        = "AWSManagedRulesAnonymousIpList"
        vendor_name = "AWS"
      }
    }
    visibility_config {
      cloudwatch_metrics_enabled = true
      metric_name                = "${local.name}-anonymous-ip-count"
      sampled_requests_enabled   = true
    }
  }

  # 3. Common Rule Set starts in COUNT; set waf_common_rule_action=BLOCK after tuning.
  rule {
    name     = "CommonRuleSet"
    priority = 3
    dynamic "override_action" {
      for_each = [var.config.waf_common_rule_action]
      content {
        dynamic "count" {
          for_each = override_action.value == "COUNT" ? [1] : []
          content {}
        }
        dynamic "none" {
          for_each = override_action.value == "BLOCK" ? [1] : []
          content {}
        }
      }
    }
    statement {
      managed_rule_group_statement {
        name        = "AWSManagedRulesCommonRuleSet"
        vendor_name = "AWS"
      }
    }
    visibility_config {
      cloudwatch_metrics_enabled = true
      metric_name                = "${local.name}-common-rules"
      sampled_requests_enabled   = true
    }
  }

  # 4. Known exploit payloads retain the managed rule group's actions.
  rule {
    name     = "KnownBadInputs"
    priority = 4
    override_action { none {} }
    statement {
      managed_rule_group_statement {
        name        = "AWSManagedRulesKnownBadInputsRuleSet"
        vendor_name = "AWS"
      }
    }
    visibility_config {
      cloudwatch_metrics_enabled = true
      metric_name                = "${local.name}-known-bad-inputs"
      sampled_requests_enabled   = true
    }
  }

  # 5. SQL injection protections retain the managed rule group's actions.
  rule {
    name     = "SQLiProtection"
    priority = 5
    override_action { none {} }
    statement {
      managed_rule_group_statement {
        name        = "AWSManagedRulesSQLiRuleSet"
        vendor_name = "AWS"
      }
    }
    visibility_config {
      cloudwatch_metrics_enabled = true
      metric_name                = "${local.name}-sqli"
      sampled_requests_enabled   = true
    }
  }

  # 6. Common Bot Control protections remain active. These selected categories
  # are counted so custom label rules below can apply the app-specific policy.
  rule {
    name     = "BotControlCommon"
    priority = 6
    override_action { none {} }
    statement {
      managed_rule_group_statement {
        name        = "AWSManagedRulesBotControlRuleSet"
        vendor_name = "AWS"
        managed_rule_group_configs {
          aws_managed_rules_bot_control_rule_set {
            inspection_level = "COMMON"
          }
        }
        rule_action_override {
          name = "SignalAutomatedBrowser"
          action_to_use { count {} }
        }
        rule_action_override {
          name = "CategoryScrapingFramework"
          action_to_use { count {} }
        }
        rule_action_override {
          name = "CategoryHttpLibrary"
          action_to_use { count {} }
        }
      }
    }
    visibility_config {
      cloudwatch_metrics_enabled = true
      metric_name                = "${local.name}-bot-control"
      sampled_requests_enabled   = true
    }
  }

  # Verified bots are allowed by AWS Bot Control's common protections. Count
  # the label for visibility while allowing later WAF checks to continue.
  rule {
    name     = "VerifiedBotVisibility"
    priority = 7
    action { count {} }
    statement {
      label_match_statement {
        scope = "LABEL"
        key   = "awswaf:managed:aws:bot-control:bot:verified"
      }
    }
    visibility_config {
      cloudwatch_metrics_enabled = true
      metric_name                = "${local.name}-verified-bots"
      sampled_requests_enabled   = true
    }
  }

  # Browser challenges are optional until the frontend/API clients support
  # AWS WAF challenge tokens. Google OAuth initiation and callback paths are excluded.
  dynamic "rule" {
    for_each = var.config.waf_enable_bot_challenge ? [1] : []
    content {
      name     = "ChallengeAutomatedBrowsers"
      priority = 8
      action { challenge {} }
      statement {
        and_statement {
          statement {
            label_match_statement {
              scope = "LABEL"
              key   = "awswaf:managed:aws:bot-control:signal:automated_browser"
            }
          }
          statement {
            not_statement {
              statement {
                or_statement {
                  statement {
                    byte_match_statement {
                      search_string         = "/auth/google"
                      positional_constraint = "STARTS_WITH"
                      field_to_match { uri_path {} }
                      text_transformation { priority = 0, type = "NONE" }
                    }
                  }
                  statement {
                    byte_match_statement {
                      search_string         = "/auth/signup"
                      positional_constraint = "EXACTLY"
                      field_to_match { uri_path {} }
                      text_transformation { priority = 0, type = "NONE" }
                    }
                  }
                }
              }
            }
          }
        }
      }
      visibility_config {
        cloudwatch_metrics_enabled = true
        metric_name                = "${local.name}-automated-browser-challenge"
        sampled_requests_enabled   = true
      }
    }
  }

  dynamic "rule" {
    for_each = var.config.waf_enable_signup_captcha ? [1] : []
    content {
      name     = "CaptchaAutomatedSignup"
      priority = 9
      action { captcha {} }
      statement {
        and_statement {
          statement {
            label_match_statement {
              scope = "LABEL"
              key   = "awswaf:managed:aws:bot-control:signal:automated_browser"
            }
          }
          statement {
            byte_match_statement {
              search_string         = "POST"
              positional_constraint = "EXACTLY"
              field_to_match { method {} }
              text_transformation { priority = 0, type = "NONE" }
            }
          }
          statement {
            byte_match_statement {
              search_string         = "/auth/signup"
              positional_constraint = "EXACTLY"
              field_to_match { uri_path {} }
              text_transformation { priority = 0, type = "NONE" }
            }
          }
        }
      }
      visibility_config {
        cloudwatch_metrics_enabled = true
        metric_name                = "${local.name}-automated-signup-captcha"
        sampled_requests_enabled   = true
      }
    }
  }

  # Scraping-framework labels are counted during observation and only blocked
  # when explicitly enabled after reviewing legitimate integration traffic.
  dynamic "rule" {
    for_each = var.config.waf_block_scraping_bots ? [1] : []
    content {
      name     = "BlockScrapingFrameworks"
      priority = 10
      action { block {} }
      statement {
        label_match_statement {
          scope = "LABEL"
          key   = "awswaf:managed:aws:bot-control:bot:category:scraping_framework"
        }
      }
      visibility_config {
        cloudwatch_metrics_enabled = true
        metric_name                = "${local.name}-scraping-framework-block"
        sampled_requests_enabled   = true
      }
    }
  }

  rule {
    name     = "KnownAutomationVisibility"
    priority = 11
    action { count {} }
    statement {
      label_match_statement {
        scope = "LABEL"
        key   = "awswaf:managed:aws:bot-control:bot:category:http_library"
      }
    }
    visibility_config {
      cloudwatch_metrics_enabled = true
      metric_name                = "${local.name}-http-library-count"
      sampled_requests_enabled   = true
    }
  }

  # 7. Reject HTTP methods outside the explicit allow list.
  rule {
    name     = "AllowedHttpMethods"
    priority = 12
    action { block {} }
    statement {
      not_statement {
        statement {
          or_statement {
            dynamic "statement" {
              for_each = var.config.waf_allowed_http_methods
              content {
                byte_match_statement {
                  search_string         = statement.value
                  positional_constraint = "EXACTLY"
                  field_to_match { method {} }
                  text_transformation { priority = 0, type = "NONE" }
                }
              }
            }
          }
        }
      }
    }
    visibility_config {
      cloudwatch_metrics_enabled = true
      metric_name                = "${local.name}-invalid-method"
      sampled_requests_enabled   = true
    }
  }

  # 8. Enforce a 2 KiB URI limit and a 16 KiB body limit on Auth endpoints.
  rule {
    name     = "MaximumUriLength"
    priority = 13
    action { block {} }
    statement {
      size_constraint_statement {
        comparison_operator = "GT"
        size                = 2048
        field_to_match { uri_path {} }
        text_transformation { priority = 0, type = "NONE" }
      }
    }
    visibility_config {
      cloudwatch_metrics_enabled = true
      metric_name                = "${local.name}-uri-too-long"
      sampled_requests_enabled   = true
    }
  }

  rule {
    name     = "AuthRequestBodyLimit"
    priority = 14
    action { block {} }
    statement {
      and_statement {
        statement {
          byte_match_statement {
            search_string         = "/auth/"
            positional_constraint = "STARTS_WITH"
            field_to_match { uri_path {} }
            text_transformation { priority = 0, type = "NONE" }
          }
        }
        statement {
          size_constraint_statement {
            comparison_operator = "GT"
            size                = 16384
            field_to_match { body { oversize_handling = "MATCH" } }
            text_transformation { priority = 0, type = "NONE" }
          }
        }
      }
    }
    visibility_config {
      cloudwatch_metrics_enabled = true
      metric_name                = "${local.name}-auth-body-too-large"
      sampled_requests_enabled   = true
    }
  }

  # 9. Global client-IP request control. AWS evaluates this approximately.
  rule {
    name     = "GlobalIpRateLimit"
    priority = 15
    action { block {} }
    statement {
      rate_based_statement {
        limit                 = var.config.waf_rate_limits.global
        aggregate_key_type    = "IP"
        evaluation_window_sec = var.config.waf_rate_window_seconds
      }
    }
    visibility_config {
      cloudwatch_metrics_enabled = true
      metric_name                = "${local.name}-global-rate-limit"
      sampled_requests_enabled   = true
    }
  }

  # Auth route limits use one independent rate-based rule per endpoint, scoped
  # to exact method/path matches and aggregated only by source IP.
  rule {
    name     = "SignupIpRateLimit"
    priority = 16
    action { block {} }
    statement {
      rate_based_statement {
        limit                 = var.config.waf_rate_limits.signup
        aggregate_key_type    = "IP"
        evaluation_window_sec = var.config.waf_rate_window_seconds
        scope_down_statement {
          and_statement {
            statement {
              byte_match_statement {
                search_string         = "POST"
                positional_constraint = "EXACTLY"
                field_to_match { method {} }
                text_transformation { priority = 0, type = "NONE" }
              }
            }
            statement {
              byte_match_statement {
                search_string         = "/auth/signup"
                positional_constraint = "EXACTLY"
                field_to_match { uri_path {} }
                text_transformation { priority = 0, type = "NONE" }
              }
            }
          }
        }
      }
    }
    visibility_config {
      cloudwatch_metrics_enabled = true
      metric_name                = "${local.name}-signup-rate-limit"
      sampled_requests_enabled   = true
    }
  }

  rule {
    name     = "LoginIpRateLimit"
    priority = 17
    action { block {} }
    statement {
      rate_based_statement {
        limit                 = var.config.waf_rate_limits.login
        aggregate_key_type    = "IP"
        evaluation_window_sec = var.config.waf_rate_window_seconds
        scope_down_statement {
          and_statement {
            statement {
              byte_match_statement {
                search_string         = "POST"
                positional_constraint = "EXACTLY"
                field_to_match { method {} }
                text_transformation { priority = 0, type = "NONE" }
              }
            }
            statement {
              byte_match_statement {
                search_string         = "/auth/login"
                positional_constraint = "EXACTLY"
                field_to_match { uri_path {} }
                text_transformation { priority = 0, type = "NONE" }
              }
            }
          }
        }
      }
    }
    visibility_config {
      cloudwatch_metrics_enabled = true
      metric_name                = "${local.name}-login-rate-limit"
      sampled_requests_enabled   = true
    }
  }

  rule {
    name     = "OtpVerificationIpRateLimit"
    priority = 18
    action { block {} }
    statement {
      rate_based_statement {
        limit                 = var.config.waf_rate_limits.otp_verify
        aggregate_key_type    = "IP"
        evaluation_window_sec = var.config.waf_rate_window_seconds
        scope_down_statement {
          and_statement {
            statement {
              byte_match_statement {
                search_string         = "POST"
                positional_constraint = "EXACTLY"
                field_to_match { method {} }
                text_transformation { priority = 0, type = "NONE" }
              }
            }
            statement {
              byte_match_statement {
                search_string         = "/auth/otp/verify"
                positional_constraint = "EXACTLY"
                field_to_match { uri_path {} }
                text_transformation { priority = 0, type = "NONE" }
              }
            }
          }
        }
      }
    }
    visibility_config {
      cloudwatch_metrics_enabled = true
      metric_name                = "${local.name}-otp-verify-rate-limit"
      sampled_requests_enabled   = true
    }
  }

  rule {
    name     = "OtpResendIpRateLimit"
    priority = 19
    action { block {} }
    statement {
      rate_based_statement {
        limit                 = var.config.waf_rate_limits.otp_resend
        aggregate_key_type    = "IP"
        evaluation_window_sec = var.config.waf_rate_window_seconds
        scope_down_statement {
          and_statement {
            statement {
              byte_match_statement {
                search_string         = "POST"
                positional_constraint = "EXACTLY"
                field_to_match { method {} }
                text_transformation { priority = 0, type = "NONE" }
              }
            }
            statement {
              byte_match_statement {
                search_string         = "/auth/otp/resend"
                positional_constraint = "EXACTLY"
                field_to_match { uri_path {} }
                text_transformation { priority = 0, type = "NONE" }
              }
            }
          }
        }
      }
    }
    visibility_config {
      cloudwatch_metrics_enabled = true
      metric_name                = "${local.name}-otp-resend-rate-limit"
      sampled_requests_enabled   = true
    }
  }

  rule {
    name     = "PasswordRecoveryIpRateLimit"
    priority = 20
    action { block {} }
    statement {
      rate_based_statement {
        limit                 = var.config.waf_rate_limits.password_forgot
        aggregate_key_type    = "IP"
        evaluation_window_sec = var.config.waf_rate_window_seconds
        scope_down_statement {
          and_statement {
            statement {
              byte_match_statement {
                search_string         = "POST"
                positional_constraint = "EXACTLY"
                field_to_match { method {} }
                text_transformation { priority = 0, type = "NONE" }
              }
            }
            statement {
              byte_match_statement {
                search_string         = "/auth/password/forgot"
                positional_constraint = "EXACTLY"
                field_to_match { uri_path {} }
                text_transformation { priority = 0, type = "NONE" }
              }
            }
          }
        }
      }
    }
    visibility_config {
      cloudwatch_metrics_enabled = true
      metric_name                = "${local.name}-password-forgot-rate-limit"
      sampled_requests_enabled   = true
    }
  }

  rule {
    name     = "PasswordResetIpRateLimit"
    priority = 21
    action { block {} }
    statement {
      rate_based_statement {
        limit                 = var.config.waf_rate_limits.password_reset
        aggregate_key_type    = "IP"
        evaluation_window_sec = var.config.waf_rate_window_seconds
        scope_down_statement {
          and_statement {
            statement {
              byte_match_statement {
                search_string         = "POST"
                positional_constraint = "EXACTLY"
                field_to_match { method {} }
                text_transformation { priority = 0, type = "NONE" }
              }
            }
            statement {
              byte_match_statement {
                search_string         = "/auth/password/reset"
                positional_constraint = "EXACTLY"
                field_to_match { uri_path {} }
                text_transformation { priority = 0, type = "NONE" }
              }
            }
          }
        }
      }
    }
    visibility_config {
      cloudwatch_metrics_enabled = true
      metric_name                = "${local.name}-password-reset-rate-limit"
      sampled_requests_enabled   = true
    }
  }

  rule {
    name     = "GoogleOAuthInitiationIpRateLimit"
    priority = 22
    action { block {} }
    statement {
      rate_based_statement {
        limit                 = var.config.waf_rate_limits.google_oauth
        aggregate_key_type    = "IP"
        evaluation_window_sec = var.config.waf_rate_window_seconds
        scope_down_statement {
          and_statement {
            statement {
              byte_match_statement {
                search_string         = "GET"
                positional_constraint = "EXACTLY"
                field_to_match { method {} }
                text_transformation { priority = 0, type = "NONE" }
              }
            }
            statement {
              byte_match_statement {
                search_string         = "/auth/google"
                positional_constraint = "EXACTLY"
                field_to_match { uri_path {} }
                text_transformation { priority = 0, type = "NONE" }
              }
            }
          }
        }
      }
    }
    visibility_config {
      cloudwatch_metrics_enabled = true
      metric_name                = "${local.name}-google-oauth-rate-limit"
      sampled_requests_enabled   = true
    }
  }

  tags = { Name = var.config.waf_web_acl_name }
}

resource "aws_cloudwatch_log_group" "cloudfront_waf" {
  provider          = aws.use1
  count             = var.config.enable_cloudfront ? 1 : 0
  name              = "aws-waf-logs-${local.name}-edge"
  retention_in_days = var.config.waf_log_retention_days
  kms_key_id        = aws_kms_key.waf_logs[0].arn
  tags              = { Name = "aws-waf-logs-${local.name}-edge" }
}

resource "aws_kms_key" "waf_logs" {
  provider                = aws.use1
  count                   = var.config.enable_cloudfront ? 1 : 0
  description             = "${local.name} CloudFront WAF log encryption"
  deletion_window_in_days = 30
  enable_key_rotation     = true
  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Sid       = "EnableAccountIAMPermissions"
        Effect    = "Allow"
        Principal = { AWS = "arn:aws:iam::${data.aws_caller_identity.current.account_id}:root" }
        Action    = "kms:*"
        Resource  = "*"
      },
      {
        Sid       = "AllowCloudWatchLogsEncryption"
        Effect    = "Allow"
        Principal = { Service = "logs.us-east-1.amazonaws.com" }
        Action    = ["kms:Encrypt*", "kms:Decrypt*", "kms:ReEncrypt*", "kms:GenerateDataKey*", "kms:Describe*"]
        Resource  = "*"
        Condition = {
          ArnLike = {
            "kms:EncryptionContext:aws:logs:arn" = "arn:aws:logs:us-east-1:${data.aws_caller_identity.current.account_id}:log-group:aws-waf-logs-${local.name}-edge"
          }
        }
      }
    ]
  })
  tags = { Name = "${local.name}-edge-waf-logs" }
}

resource "aws_kms_alias" "waf_logs" {
  provider      = aws.use1
  count         = var.config.enable_cloudfront ? 1 : 0
  name          = "alias/${local.name}-edge-waf-logs"
  target_key_id = aws_kms_key.waf_logs[0].key_id
}

data "aws_iam_policy_document" "cloudfront_waf_logs" {
  count = var.config.enable_cloudfront ? 1 : 0

  statement {
    sid    = "AWSWAFLogDelivery"
    effect = "Allow"
    principals {
      type        = "Service"
      identifiers = ["delivery.logs.amazonaws.com"]
    }
    actions   = ["logs:CreateLogStream", "logs:PutLogEvents"]
    resources = ["${aws_cloudwatch_log_group.cloudfront_waf[0].arn}:*"]
    condition {
      test     = "ArnLike"
      variable = "aws:SourceArn"
      values   = ["arn:aws:logs:us-east-1:${data.aws_caller_identity.current.account_id}:*"]
    }
    condition {
      test     = "StringEquals"
      variable = "aws:SourceAccount"
      values   = [data.aws_caller_identity.current.account_id]
    }
  }
}

resource "aws_cloudwatch_log_resource_policy" "cloudfront_waf_logs" {
  provider        = aws.use1
  count           = var.config.enable_cloudfront ? 1 : 0
  policy_name     = "${local.name}-edge-waf-log-delivery"
  policy_document = data.aws_iam_policy_document.cloudfront_waf_logs[0].json
}

resource "aws_wafv2_web_acl_logging_configuration" "cloudfront" {
  provider                = aws.use1
  count                   = var.config.enable_cloudfront ? 1 : 0
  resource_arn            = aws_wafv2_web_acl.cloudfront[0].arn
  log_destination_configs = [aws_cloudwatch_log_group.cloudfront_waf[0].arn]

  redacted_fields { single_header { name = "authorization" } }
  redacted_fields { single_header { name = "cookie" } }
  redacted_fields { single_header { name = "set-cookie" } }
  redacted_fields { query_string {} }

  depends_on = [aws_cloudwatch_log_resource_policy.cloudfront_waf_logs]
}
