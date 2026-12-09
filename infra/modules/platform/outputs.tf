output "aws_region" {
  description = "AWS region containing this environment."
  value       = var.config.aws_region
}

output "aws_account_id" {
  description = "AWS account ID used for this deployment."
  value       = data.aws_caller_identity.current.account_id
}

output "vpc_id" {
  description = "Rydex VPC ID."
  value       = aws_vpc.main.id
}

output "public_subnet_ids" {
  description = "Public subnet IDs for the ALB and NAT gateways."
  value       = [for subnet in aws_subnet.public : subnet.id]
}

output "private_app_subnet_ids" {
  description = "Private application subnet IDs for ECS tasks."
  value       = [for subnet in aws_subnet.app : subnet.id]
}

output "isolated_data_subnet_ids" {
  description = "Isolated private data subnet IDs for RDS and ElastiCache."
  value       = [for subnet in aws_subnet.data : subnet.id]
}

output "alb_dns_name" {
  description = "Application Load Balancer DNS name."
  value       = aws_lb.main.dns_name
}

output "cloudfront_domain_name" {
  description = "CloudFront domain name, if CloudFront is enabled."
  value       = try(aws_cloudfront_distribution.main[0].domain_name, null)
}

output "cloudfront_web_acl_arn" {
  description = "CloudFront-scope WAF ACL ARN when the distribution is enabled."
  value       = try(aws_wafv2_web_acl.cloudfront[0].arn, null)
}

output "cloudfront_web_acl_id" {
  description = "CloudFront-scope WAF ACL ID when the distribution is enabled."
  value       = try(aws_wafv2_web_acl.cloudfront[0].id, null)
}

output "cloudfront_web_acl_name" {
  description = "CloudFront-scope WAF ACL name when the distribution is enabled."
  value       = try(aws_wafv2_web_acl.cloudfront[0].name, null)
}

output "cloudfront_waf_log_group_arn" {
  description = "CloudWatch Logs destination ARN for the CloudFront WAF when enabled."
  value       = try(aws_cloudwatch_log_group.cloudfront_waf[0].arn, null)
}

output "frontend_assets_bucket_name" {
  description = "Private S3 bucket for immutable Next.js build assets when CloudFront is enabled."
  value       = try(aws_s3_bucket.frontend_assets[0].bucket, null)
}

output "socket_target_group_arn" {
  description = "ALB target group prepared for the Socket.IO service."
  value       = aws_lb_target_group.socket.arn
}

output "route53_zone_id" {
  description = "Existing or Terraform-created public hosted zone ID; empty when Route 53 is not configured."
  value       = local.route53_zone_id
}

output "route53_zone_name" {
  description = "Public hosted zone name; empty when Route 53 is not configured."
  value       = local.route53_zone_name
}

output "route53_zone_name_servers" {
  description = "Nameservers to delegate at the domain registrar when Terraform creates a new hosted zone."
  value = var.config.create_route53_zone ? aws_route53_zone.public[0].name_servers : (
    var.config.route53_zone_id != "" ? data.aws_route53_zone.existing[0].name_servers : []
  )
}

output "route53_app_fqdn" {
  description = "Public application hostname managed by this Terraform root, or null when DNS is not configured."
  value       = try(aws_route53_record.app[0].fqdn, null)
}

output "route53_app_aaaa_fqdn" {
  description = "IPv6 application hostname when CloudFront and Route 53 are both configured, or null otherwise."
  value       = try(aws_route53_record.app_aaaa[0].fqdn, null)
}

output "ecs_cluster_name" {
  description = "ECS cluster name."
  value       = aws_ecs_cluster.main.name
}

output "ecs_services" {
  description = "ECS service names for the currently containerized Auth and Gateway components."
  value = {
    auth    = aws_ecs_service.auth.name
    gateway = aws_ecs_service.gateway.name
  }
}

output "ecs_security_group_id" {
  description = "Security group ID to use for ECS task networking and the Auth migration task."
  value       = aws_security_group.ecs.id
}

output "jenkins_agent_security_group_id" {
  description = "Security group ID for private Jenkins agent instances."
  value       = aws_security_group.jenkins_agent.id
}

output "ecs_task_families" {
  description = "Task-definition family names used by Jenkins."
  value = {
    auth    = aws_ecs_task_definition.auth.family
    gateway = aws_ecs_task_definition.gateway.family
  }
}

output "ecr_repository_urls" {
  description = "Container registry URLs."
  value       = { for name, repository in aws_ecr_repository.services : name => repository.repository_url }
}

output "rds_endpoint" {
  description = "Private PostgreSQL endpoint."
  value       = aws_db_instance.main.address
}

output "auth_database_url_secret_arn" {
  description = "Secrets Manager ARN containing JSON key DATABASE_URL."
  value       = aws_secretsmanager_secret.database_url.arn
}

output "auth_service_discovery_name" {
  description = "Private service-discovery hostname used by Gateway."
  value       = "auth.${aws_service_discovery_private_dns_namespace.main.name}"
}

output "redis_primary_endpoint" {
  description = "Private Redis endpoint."
  value       = aws_elasticache_replication_group.main.primary_endpoint_address
}

output "redis_auth_secret_arn" {
  description = "Secrets Manager ARN containing the Redis AUTH token."
  value       = aws_secretsmanager_secret.redis_auth.arn
}

output "notifications_queue_url" {
  description = "SQS URL for asynchronous notification work."
  value       = aws_sqs_queue.notifications.url
}

output "notifications_dead_letter_queue_arn" {
  description = "SQS dead-letter queue ARN."
  value       = aws_sqs_queue.notifications_dlq.arn
}

output "domain_event_bus_name" {
  description = "EventBridge bus for domain events."
  value       = aws_cloudwatch_event_bus.domain.name
}

output "uploads_bucket_name" {
  description = "Private user uploads bucket name."
  value       = aws_s3_bucket.uploads.bucket
}

output "audit_bucket_name" {
  description = "Private S3 bucket for CloudTrail and AWS Config delivery."
  value       = aws_s3_bucket.audit.bucket
}

output "cloudtrail_arn" {
  description = "Multi-region CloudTrail trail ARN."
  value       = aws_cloudtrail.main.arn
}

output "config_recorder_name" {
  description = "AWS Config recorder name."
  value       = aws_config_configuration_recorder.main.name
}

output "jenkins_agent_instance_profile" {
  description = "Instance profile for a Jenkins agent EC2 instance; does not create the instance."
  value       = aws_iam_instance_profile.jenkins_agent.name
}

output "jenkins_controller_instance_profile" {
  description = "Instance profile for a Jenkins controller EC2 instance; does not create the instance."
  value       = aws_iam_instance_profile.jenkins_controller.name
}

output "kms_key_arn" {
  description = "Customer-managed key for supported data resources."
  value       = aws_kms_key.data.arn
}
