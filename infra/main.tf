# Root composition: configure providers and connect the AWS platform components.
locals {
  common_tags = merge(var.tags, {
    Project     = var.project_name
    Environment = var.environment
    ManagedBy   = "Terraform"
  })
}

module "platform" {
  source = "./modules/platform"

  providers = {
    aws      = aws
    aws.use1 = aws.use1
    random   = random
  }

  config = {
    aws_region                       = var.aws_region
    project_name                     = var.project_name
    environment                      = var.environment
    vpc_cidr                         = var.vpc_cidr
    availability_zone_count          = var.availability_zone_count
    nat_gateway_count                = var.nat_gateway_count
    certificate_arn                  = var.certificate_arn
    route53_zone_id                  = var.route53_zone_id
    create_route53_zone              = var.create_route53_zone
    route53_zone_name                = var.route53_zone_name
    route53_record_name              = var.route53_record_name
    cloudfront_certificate_arn       = var.cloudfront_certificate_arn
    auth_runtime_secret_arn          = var.auth_runtime_secret_arn
    terraform_state_bucket_name      = var.terraform_state_bucket_name
    auth_database_name               = var.auth_database_name
    database_instance_class          = var.database_instance_class
    database_allocated_storage_gb    = var.database_allocated_storage_gb
    database_max_allocated_storage_gb = var.database_max_allocated_storage_gb
    redis_node_type                  = var.redis_node_type
    redis_node_count                 = var.redis_node_count
    ecs_cpu                          = var.ecs_cpu
    ecs_memory                       = var.ecs_memory
    initial_ecs_desired_count        = var.initial_ecs_desired_count
    enable_cloudfront                = var.enable_cloudfront
    tags                             = var.tags
    waf_web_acl_name                 = var.waf_web_acl_name
    waf_log_retention_days           = var.waf_log_retention_days
    waf_common_rule_action           = var.waf_common_rule_action
    waf_rate_limits                  = var.waf_rate_limits
    waf_rate_window_seconds          = var.waf_rate_window_seconds
    waf_allowed_http_methods         = var.waf_allowed_http_methods
    waf_enable_bot_challenge         = var.waf_enable_bot_challenge
    waf_enable_signup_captcha        = var.waf_enable_signup_captcha
    waf_block_scraping_bots          = var.waf_block_scraping_bots
  }

  cloudfront_origin_header_secret = var.cloudfront_origin_header_secret
}
