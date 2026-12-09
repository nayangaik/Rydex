variable "aws_region" {
  description = "AWS region for the Rydex environment."
  type        = string
  default     = "ap-south-1"
}

variable "project_name" {
  description = "Short resource-name prefix. Use lowercase letters, digits, and hyphens."
  type        = string
  default     = "rydex"
  validation {
    condition     = can(regex("^[a-z][a-z0-9-]{1,18}$", var.project_name))
    error_message = "project_name must be 2-19 lowercase letters, digits, or hyphens and start with a letter."
  }
}

variable "environment" {
  description = "Environment name; production enables deletion protection and longer retention."
  type        = string
  default     = "dev"
  validation {
    condition     = contains(["dev", "staging", "prod"], var.environment)
    error_message = "environment must be dev, staging, or prod."
  }
}

variable "vpc_cidr" {
  description = "CIDR block for the VPC."
  type        = string
  default     = "10.40.0.0/16"
}

variable "availability_zone_count" {
  description = "Number of Availability Zones. Use at least two for this architecture."
  type        = number
  default     = 2
  validation {
    condition     = var.availability_zone_count >= 2 && var.availability_zone_count <= 3
    error_message = "availability_zone_count must be 2 or 3."
  }
}

variable "nat_gateway_count" {
  description = "NAT gateways. One lowers Dev cost; one per AZ improves availability."
  type        = number
  default     = 1
  validation {
    condition     = var.nat_gateway_count >= 1 && var.nat_gateway_count <= var.availability_zone_count
    error_message = "nat_gateway_count must be between 1 and availability_zone_count."
  }
}

variable "certificate_arn" {
  description = "Optional ACM certificate ARN in this region. When set, ALB uses HTTPS and redirects HTTP."
  type        = string
  default     = ""
}

variable "route53_zone_id" {
  description = "Existing public Route 53 hosted zone ID. Leave empty to optionally create a hosted zone."
  type        = string
  default     = ""
  validation {
    condition     = var.route53_zone_id == "" || !var.create_route53_zone
    error_message = "Set either route53_zone_id or create_route53_zone, not both."
  }
}

variable "create_route53_zone" {
  description = "Create a public Route 53 hosted zone when no existing zone ID is supplied."
  type        = bool
  default     = false
}

variable "route53_zone_name" {
  description = "Apex domain name for a newly created public hosted zone, such as example.com."
  type        = string
  default     = ""
  validation {
    condition     = !var.create_route53_zone || trimspace(var.route53_zone_name) != ""
    error_message = "route53_zone_name is required when create_route53_zone is true."
  }
}

variable "route53_record_name" {
  description = "Public DNS name to route to CloudFront or the ALB, such as app.example.com. Empty disables DNS record creation."
  type        = string
  default     = ""
  validation {
    condition     = var.route53_record_name == "" || var.route53_zone_id != "" || (var.create_route53_zone && var.route53_zone_name != "")
    error_message = "route53_record_name requires an existing hosted zone ID or a newly created zone name."
  }
}

variable "cloudfront_certificate_arn" {
  description = "Optional ACM certificate ARN in us-east-1 for a CloudFront custom hostname. Required when CloudFront and route53_record_name are both set."
  type        = string
  default     = ""
  validation {
    condition     = !var.enable_cloudfront || var.route53_record_name == "" || var.cloudfront_certificate_arn != ""
    error_message = "CloudFront custom DNS names require cloudfront_certificate_arn from us-east-1."
  }
}

variable "auth_runtime_secret_arn" {
  description = "Secrets Manager JSON secret for Auth keys OTP_HASH_SECRET, JWT_PRIVATE_KEY, JWT_ISSUER, JWT_AUDIENCE, EMAIL, and EMAIL_PASS."
  type        = string
  default     = ""
}

variable "terraform_state_bucket_name" {
  description = "Optional S3 state bucket name. When set, Jenkins receives access only to this environment's state key prefix."
  type        = string
  default     = ""
}

variable "auth_database_name" {
  description = "Database name used by Auth and its Prisma schema."
  type        = string
  default     = "rydex"
}

variable "database_instance_class" {
  description = "RDS instance size."
  type        = string
  default     = "db.t4g.micro"
}

variable "database_allocated_storage_gb" {
  description = "Initial encrypted RDS storage size."
  type        = number
  default     = 20
}

variable "database_max_allocated_storage_gb" {
  description = "Maximum autoscaled RDS storage size."
  type        = number
  default     = 100
}

variable "redis_node_type" {
  description = "ElastiCache node size."
  type        = string
  default     = "cache.t4g.micro"
}

variable "redis_node_count" {
  description = "Redis nodes; use at least two for automatic failover."
  type        = number
  default     = 1
  validation {
    condition     = var.redis_node_count >= 1 && var.redis_node_count <= 6
    error_message = "redis_node_count must be from 1 through 6."
  }
}

variable "ecs_cpu" {
  description = "Fargate task CPU units for Auth and Gateway."
  type        = number
  default     = 512
}

variable "ecs_memory" {
  description = "Fargate task memory in MiB for Auth and Gateway."
  type        = number
  default     = 1024
}

variable "initial_ecs_desired_count" {
  description = "Initial desired count. Start at 0 until first images are pushed; Jenkins can scale a service on deploy."
  type        = number
  default     = 0
  validation {
    condition     = var.initial_ecs_desired_count >= 0 && var.initial_ecs_desired_count <= 10
    error_message = "initial_ecs_desired_count must be between 0 and 10."
  }
}

variable "enable_cloudfront" {
  description = "Create an optional CloudFront distribution in front of the ALB."
  type        = bool
  default     = false
}

variable "cloudfront_origin_header_secret" {
  description = "Long random value used to restrict direct requests to the ALB when CloudFront is enabled."
  type        = string
  default     = ""
  sensitive   = true
  validation {
    condition     = !var.enable_cloudfront || length(var.cloudfront_origin_header_secret) >= 32
    error_message = "Set cloudfront_origin_header_secret to at least 32 characters when CloudFront is enabled."
  }
}

variable "waf_web_acl_name" {
  description = "Name of the CloudFront edge WAF Web ACL. Keep unique within the AWS account and scope."
  type        = string
  default     = "rydex-edge-web-acl"
}

variable "waf_log_retention_days" {
  description = "Retention period for CloudFront WAF logs in us-east-1."
  type        = number
  default     = 30
  validation {
    condition     = contains([1, 3, 5, 7, 14, 30, 60, 90, 120, 150, 180, 365, 400, 545, 731, 1096, 1827, 2192, 2557, 2922, 3288, 3653], var.waf_log_retention_days)
    error_message = "waf_log_retention_days must be a CloudWatch Logs supported retention value."
  }
}

variable "waf_common_rule_action" {
  description = "Initial action for AWS Managed Common Rule Set matches: COUNT for observation or BLOCK to enforce."
  type        = string
  default     = "COUNT"
  validation {
    condition     = contains(["COUNT", "BLOCK"], var.waf_common_rule_action)
    error_message = "waf_common_rule_action must be COUNT or BLOCK."
  }
}

variable "waf_rate_limits" {
  description = "Initial per-IP request thresholds over waf_rate_window_seconds for global and sensitive Auth endpoints."
  type        = map(number)
  default = {
    global          = 2000
    signup          = 20
    login           = 30
    otp_verify      = 10
    otp_resend      = 10
    password_forgot = 10
    password_reset  = 10
    google_oauth    = 30
  }
  validation {
    condition = alltrue([
      for key in ["global", "signup", "login", "otp_verify", "otp_resend", "password_forgot", "password_reset", "google_oauth"] :
      contains(keys(var.waf_rate_limits), key) && var.waf_rate_limits[key] >= 10
    ])
    error_message = "waf_rate_limits must include every documented key and each threshold must be at least 10."
  }
}

variable "waf_rate_window_seconds" {
  description = "AWS WAF rate-based rule evaluation window in seconds."
  type        = number
  default     = 300
  validation {
    condition     = contains([60, 120, 300, 600], var.waf_rate_window_seconds)
    error_message = "waf_rate_window_seconds must be 60, 120, 300, or 600."
  }
}

variable "waf_allowed_http_methods" {
  description = "HTTP methods allowed by the edge WAF."
  type        = set(string)
  default     = ["GET", "POST", "HEAD", "OPTIONS"]
  validation {
    condition     = length(var.waf_allowed_http_methods) > 0 && alltrue([for method in var.waf_allowed_http_methods : contains(["GET", "POST", "HEAD", "OPTIONS", "PUT", "PATCH", "DELETE"], method)])
    error_message = "waf_allowed_http_methods must contain one or more supported uppercase HTTP methods."
  }
}

variable "waf_enable_bot_challenge" {
  description = "Challenge requests labeled as automated browsers. Enable after validating browser and API challenge-token support."
  type        = bool
  default     = false
}

variable "waf_enable_signup_captcha" {
  description = "Apply CAPTCHA to automated-browser signup requests. Requires frontend AWS WAF CAPTCHA SDK integration."
  type        = bool
  default     = false
}

variable "waf_block_scraping_bots" {
  description = "Block requests labeled as scraping frameworks; disable during initial observation if these clients may be legitimate."
  type        = bool
  default     = false
}

variable "tags" {
  description = "Additional tags applied to resources."
  type        = map(string)
  default     = {}
}
