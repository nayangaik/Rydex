output "aws_region" {
  description = "AWS region containing this environment."
  value       = module.platform.aws_region
}

output "aws_account_id" {
  description = "AWS account ID used for this deployment."
  value       = module.platform.aws_account_id
}

output "vpc_id" {
  description = "Rydex VPC ID."
  value       = module.platform.vpc_id
}

output "public_subnet_ids" {
  description = "Public subnet IDs for the ALB and NAT gateways."
  value       = module.platform.public_subnet_ids
}

output "private_app_subnet_ids" {
  description = "Private application subnet IDs for ECS tasks."
  value       = module.platform.private_app_subnet_ids
}

output "isolated_data_subnet_ids" {
  description = "Isolated private data subnet IDs for RDS and ElastiCache."
  value       = module.platform.isolated_data_subnet_ids
}

output "alb_dns_name" {
  description = "Application Load Balancer DNS name."
  value       = module.platform.alb_dns_name
}

output "cloudfront_domain_name" {
  description = "CloudFront domain name, if CloudFront is enabled."
  value       = module.platform.cloudfront_domain_name
}

output "cloudfront_web_acl_arn" {
  description = "CloudFront-scope WAF ACL ARN when the distribution is enabled."
  value       = module.platform.cloudfront_web_acl_arn
}

output "cloudfront_web_acl_id" {
  description = "CloudFront-scope WAF ACL ID when the distribution is enabled."
  value       = module.platform.cloudfront_web_acl_id
}

output "cloudfront_web_acl_name" {
  description = "CloudFront-scope WAF ACL name when the distribution is enabled."
  value       = module.platform.cloudfront_web_acl_name
}

output "cloudfront_waf_log_group_arn" {
  description = "CloudWatch Logs destination ARN for the CloudFront WAF when enabled."
  value       = module.platform.cloudfront_waf_log_group_arn
}

output "frontend_assets_bucket_name" {
  description = "Private S3 bucket for immutable Next.js build assets when CloudFront is enabled."
  value       = module.platform.frontend_assets_bucket_name
}

output "socket_target_group_arn" {
  description = "ALB target group prepared for the Socket.IO service."
  value       = module.platform.socket_target_group_arn
}

output "route53_zone_id" {
  description = "Existing or Terraform-created public hosted zone ID; empty when Route 53 is not configured."
  value       = module.platform.route53_zone_id
}

output "route53_zone_name" {
  description = "Public hosted zone name; empty when Route 53 is not configured."
  value       = module.platform.route53_zone_name
}

output "route53_zone_name_servers" {
  description = "Nameservers to delegate at the domain registrar when Terraform creates a new hosted zone."
  value       = module.platform.route53_zone_name_servers
}

output "route53_app_fqdn" {
  description = "Public application hostname managed by this Terraform root, or null when DNS is not configured."
  value       = module.platform.route53_app_fqdn
}

output "route53_app_aaaa_fqdn" {
  description = "IPv6 application hostname when CloudFront and Route 53 are both configured, or null otherwise."
  value       = module.platform.route53_app_aaaa_fqdn
}

output "ecs_cluster_name" {
  description = "ECS cluster name."
  value       = module.platform.ecs_cluster_name
}

output "ecs_services" {
  description = "ECS service names for the currently containerized Auth and Gateway components."
  value       = module.platform.ecs_services
}

output "ecs_security_group_id" {
  description = "Security group ID to use for ECS task networking and the Auth migration task."
  value       = module.platform.ecs_security_group_id
}

output "jenkins_agent_security_group_id" {
  description = "Security group ID for private Jenkins agent instances."
  value       = module.platform.jenkins_agent_security_group_id
}

output "ecs_task_families" {
  description = "Task-definition family names used by Jenkins."
  value       = module.platform.ecs_task_families
}

output "ecr_repository_urls" {
  description = "Container registry URLs."
  value       = module.platform.ecr_repository_urls
}

output "rds_endpoint" {
  description = "Private PostgreSQL endpoint."
  value       = module.platform.rds_endpoint
}

output "auth_database_url_secret_arn" {
  description = "Secrets Manager ARN containing JSON key DATABASE_URL."
  value       = module.platform.auth_database_url_secret_arn
}

output "auth_service_discovery_name" {
  description = "Private service-discovery hostname used by Gateway."
  value       = module.platform.auth_service_discovery_name
}

output "redis_primary_endpoint" {
  description = "Private Redis endpoint."
  value       = module.platform.redis_primary_endpoint
}

output "redis_auth_secret_arn" {
  description = "Secrets Manager ARN containing the Redis AUTH token."
  value       = module.platform.redis_auth_secret_arn
}

output "notifications_queue_url" {
  description = "SQS URL for asynchronous notification work."
  value       = module.platform.notifications_queue_url
}

output "notifications_dead_letter_queue_arn" {
  description = "SQS dead-letter queue ARN."
  value       = module.platform.notifications_dead_letter_queue_arn
}

output "domain_event_bus_name" {
  description = "EventBridge bus for domain events."
  value       = module.platform.domain_event_bus_name
}

output "uploads_bucket_name" {
  description = "Private user uploads bucket name."
  value       = module.platform.uploads_bucket_name
}

output "audit_bucket_name" {
  description = "Private S3 bucket for CloudTrail and AWS Config delivery."
  value       = module.platform.audit_bucket_name
}

output "cloudtrail_arn" {
  description = "Multi-region CloudTrail trail ARN."
  value       = module.platform.cloudtrail_arn
}

output "config_recorder_name" {
  description = "AWS Config recorder name."
  value       = module.platform.config_recorder_name
}

output "jenkins_agent_instance_profile" {
  description = "Instance profile for a Jenkins agent EC2 instance; does not create the instance."
  value       = module.platform.jenkins_agent_instance_profile
}

output "jenkins_controller_instance_profile" {
  description = "Instance profile for a Jenkins controller EC2 instance; does not create the instance."
  value       = module.platform.jenkins_controller_instance_profile
}

output "kms_key_arn" {
  description = "Customer-managed key for supported data resources."
  value       = module.platform.kms_key_arn
}
