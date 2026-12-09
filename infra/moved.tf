moved {
  from = aws_route53_zone.public
  to   = module.platform.aws_route53_zone.public
}

moved {
  from = aws_vpc.main
  to   = module.platform.aws_vpc.main
}

moved {
  from = aws_internet_gateway.main
  to   = module.platform.aws_internet_gateway.main
}

moved {
  from = aws_subnet.public
  to   = module.platform.aws_subnet.public
}

moved {
  from = aws_subnet.app
  to   = module.platform.aws_subnet.app
}

moved {
  from = aws_subnet.data
  to   = module.platform.aws_subnet.data
}

moved {
  from = aws_route_table.public
  to   = module.platform.aws_route_table.public
}

moved {
  from = aws_route.public_internet
  to   = module.platform.aws_route.public_internet
}

moved {
  from = aws_route_table_association.public
  to   = module.platform.aws_route_table_association.public
}

moved {
  from = aws_eip.nat
  to   = module.platform.aws_eip.nat
}

moved {
  from = aws_nat_gateway.main
  to   = module.platform.aws_nat_gateway.main
}

moved {
  from = aws_route_table.app
  to   = module.platform.aws_route_table.app
}

moved {
  from = aws_route.app_egress
  to   = module.platform.aws_route.app_egress
}

moved {
  from = aws_route_table_association.app
  to   = module.platform.aws_route_table_association.app
}

moved {
  from = aws_route_table.data
  to   = module.platform.aws_route_table.data
}

moved {
  from = aws_route_table_association.data
  to   = module.platform.aws_route_table_association.data
}

moved {
  from = aws_kms_key.data
  to   = module.platform.aws_kms_key.data
}

moved {
  from = aws_kms_alias.data
  to   = module.platform.aws_kms_alias.data
}

moved {
  from = aws_security_group.alb
  to   = module.platform.aws_security_group.alb
}

moved {
  from = aws_security_group.ecs
  to   = module.platform.aws_security_group.ecs
}

moved {
  from = aws_security_group.database
  to   = module.platform.aws_security_group.database
}

moved {
  from = aws_security_group.redis
  to   = module.platform.aws_security_group.redis
}

moved {
  from = aws_security_group.endpoints
  to   = module.platform.aws_security_group.endpoints
}

moved {
  from = aws_vpc_endpoint.s3
  to   = module.platform.aws_vpc_endpoint.s3
}

moved {
  from = aws_vpc_endpoint.interface
  to   = module.platform.aws_vpc_endpoint.interface
}

moved {
  from = aws_db_subnet_group.main
  to   = module.platform.aws_db_subnet_group.main
}

moved {
  from = random_password.database
  to   = module.platform.random_password.database
}

moved {
  from = aws_db_instance.main
  to   = module.platform.aws_db_instance.main
}

moved {
  from = aws_secretsmanager_secret.database_url
  to   = module.platform.aws_secretsmanager_secret.database_url
}

moved {
  from = aws_secretsmanager_secret_version.database_url
  to   = module.platform.aws_secretsmanager_secret_version.database_url
}

moved {
  from = aws_elasticache_subnet_group.main
  to   = module.platform.aws_elasticache_subnet_group.main
}

moved {
  from = random_password.redis
  to   = module.platform.random_password.redis
}

moved {
  from = aws_elasticache_replication_group.main
  to   = module.platform.aws_elasticache_replication_group.main
}

moved {
  from = aws_secretsmanager_secret.redis_auth
  to   = module.platform.aws_secretsmanager_secret.redis_auth
}

moved {
  from = aws_secretsmanager_secret_version.redis_auth
  to   = module.platform.aws_secretsmanager_secret_version.redis_auth
}

moved {
  from = aws_ecr_repository.services
  to   = module.platform.aws_ecr_repository.services
}

moved {
  from = aws_ecr_lifecycle_policy.services
  to   = module.platform.aws_ecr_lifecycle_policy.services
}

moved {
  from = aws_cloudwatch_log_group.services
  to   = module.platform.aws_cloudwatch_log_group.services
}

moved {
  from = aws_cloudwatch_log_group.jenkins
  to   = module.platform.aws_cloudwatch_log_group.jenkins
}

moved {
  from = aws_ecs_cluster.main
  to   = module.platform.aws_ecs_cluster.main
}

moved {
  from = aws_iam_role.ecs_execution
  to   = module.platform.aws_iam_role.ecs_execution
}

moved {
  from = aws_iam_role_policy_attachment.ecs_execution_managed
  to   = module.platform.aws_iam_role_policy_attachment.ecs_execution_managed
}

moved {
  from = aws_iam_role_policy.ecs_execution_secrets
  to   = module.platform.aws_iam_role_policy.ecs_execution_secrets
}

moved {
  from = aws_iam_role.auth_task
  to   = module.platform.aws_iam_role.auth_task
}

moved {
  from = aws_iam_role.gateway_task
  to   = module.platform.aws_iam_role.gateway_task
}

moved {
  from = aws_cloudwatch_metric_alarm.ecs_cpu
  to   = module.platform.aws_cloudwatch_metric_alarm.ecs_cpu
}

moved {
  from = aws_service_discovery_private_dns_namespace.main
  to   = module.platform.aws_service_discovery_private_dns_namespace.main
}

moved {
  from = aws_service_discovery_service.auth
  to   = module.platform.aws_service_discovery_service.auth
}

moved {
  from = aws_lb.main
  to   = module.platform.aws_lb.main
}

moved {
  from = aws_lb_target_group.gateway
  to   = module.platform.aws_lb_target_group.gateway
}

moved {
  from = aws_lb_target_group.socket
  to   = module.platform.aws_lb_target_group.socket
}

moved {
  from = aws_lb_listener.http
  to   = module.platform.aws_lb_listener.http
}

moved {
  from = aws_lb_listener_rule.cloudfront_origin
  to   = module.platform.aws_lb_listener_rule.cloudfront_origin
}

moved {
  from = aws_lb_listener_rule.socket_http
  to   = module.platform.aws_lb_listener_rule.socket_http
}

moved {
  from = aws_lb_listener_rule.socket_https
  to   = module.platform.aws_lb_listener_rule.socket_https
}

moved {
  from = aws_lb_listener.https
  to   = module.platform.aws_lb_listener.https
}

moved {
  from = aws_lb_listener.http_redirect
  to   = module.platform.aws_lb_listener.http_redirect
}

moved {
  from = aws_wafv2_web_acl.alb
  to   = module.platform.aws_wafv2_web_acl.alb
}

moved {
  from = aws_wafv2_web_acl_association.alb
  to   = module.platform.aws_wafv2_web_acl_association.alb
}

moved {
  from = aws_cloudfront_distribution.main
  to   = module.platform.aws_cloudfront_distribution.main
}

moved {
  from = aws_cloudfront_origin_access_control.static
  to   = module.platform.aws_cloudfront_origin_access_control.static
}

moved {
  from = aws_s3_bucket.frontend_assets
  to   = module.platform.aws_s3_bucket.frontend_assets
}

moved {
  from = aws_s3_bucket_public_access_block.frontend_assets
  to   = module.platform.aws_s3_bucket_public_access_block.frontend_assets
}

moved {
  from = aws_s3_bucket_ownership_controls.frontend_assets
  to   = module.platform.aws_s3_bucket_ownership_controls.frontend_assets
}

moved {
  from = aws_s3_bucket_server_side_encryption_configuration.frontend_assets
  to   = module.platform.aws_s3_bucket_server_side_encryption_configuration.frontend_assets
}

moved {
  from = aws_s3_bucket_versioning.frontend_assets
  to   = module.platform.aws_s3_bucket_versioning.frontend_assets
}

moved {
  from = aws_s3_bucket_lifecycle_configuration.frontend_assets
  to   = module.platform.aws_s3_bucket_lifecycle_configuration.frontend_assets
}

moved {
  from = aws_s3_bucket_policy.frontend_assets
  to   = module.platform.aws_s3_bucket_policy.frontend_assets
}

moved {
  from = aws_wafv2_web_acl.cloudfront
  to   = module.platform.aws_wafv2_web_acl.cloudfront
}

moved {
  from = aws_route53_record.app
  to   = module.platform.aws_route53_record.app
}

moved {
  from = aws_route53_record.app_aaaa
  to   = module.platform.aws_route53_record.app_aaaa
}

moved {
  from = aws_ecs_task_definition.auth
  to   = module.platform.aws_ecs_task_definition.auth
}

moved {
  from = aws_ecs_task_definition.gateway
  to   = module.platform.aws_ecs_task_definition.gateway
}

moved {
  from = aws_ecs_service.auth
  to   = module.platform.aws_ecs_service.auth
}

moved {
  from = aws_ecs_service.gateway
  to   = module.platform.aws_ecs_service.gateway
}

moved {
  from = aws_s3_bucket.uploads
  to   = module.platform.aws_s3_bucket.uploads
}

moved {
  from = aws_s3_bucket_public_access_block.uploads
  to   = module.platform.aws_s3_bucket_public_access_block.uploads
}

moved {
  from = aws_s3_bucket_server_side_encryption_configuration.uploads
  to   = module.platform.aws_s3_bucket_server_side_encryption_configuration.uploads
}

moved {
  from = aws_s3_bucket_versioning.uploads
  to   = module.platform.aws_s3_bucket_versioning.uploads
}

moved {
  from = aws_s3_bucket.audit
  to   = module.platform.aws_s3_bucket.audit
}

moved {
  from = aws_s3_bucket_public_access_block.audit
  to   = module.platform.aws_s3_bucket_public_access_block.audit
}

moved {
  from = aws_s3_bucket_server_side_encryption_configuration.audit
  to   = module.platform.aws_s3_bucket_server_side_encryption_configuration.audit
}

moved {
  from = aws_s3_bucket_versioning.audit
  to   = module.platform.aws_s3_bucket_versioning.audit
}

moved {
  from = aws_s3_bucket_policy.audit
  to   = module.platform.aws_s3_bucket_policy.audit
}

moved {
  from = aws_cloudtrail.main
  to   = module.platform.aws_cloudtrail.main
}

moved {
  from = aws_iam_role.config
  to   = module.platform.aws_iam_role.config
}

moved {
  from = aws_iam_role_policy_attachment.config_managed
  to   = module.platform.aws_iam_role_policy_attachment.config_managed
}

moved {
  from = aws_config_configuration_recorder.main
  to   = module.platform.aws_config_configuration_recorder.main
}

moved {
  from = aws_config_delivery_channel.main
  to   = module.platform.aws_config_delivery_channel.main
}

moved {
  from = aws_config_configuration_recorder_status.main
  to   = module.platform.aws_config_configuration_recorder_status.main
}

moved {
  from = aws_sqs_queue.notifications_dlq
  to   = module.platform.aws_sqs_queue.notifications_dlq
}

moved {
  from = aws_sqs_queue.notifications
  to   = module.platform.aws_sqs_queue.notifications
}

moved {
  from = aws_cloudwatch_event_bus.domain
  to   = module.platform.aws_cloudwatch_event_bus.domain
}

moved {
  from = aws_iam_role.jenkins_agent
  to   = module.platform.aws_iam_role.jenkins_agent
}

moved {
  from = aws_security_group.jenkins_agent
  to   = module.platform.aws_security_group.jenkins_agent
}

moved {
  from = aws_iam_instance_profile.jenkins_agent
  to   = module.platform.aws_iam_instance_profile.jenkins_agent
}

moved {
  from = aws_iam_role_policy_attachment.jenkins_ssm
  to   = module.platform.aws_iam_role_policy_attachment.jenkins_ssm
}

moved {
  from = aws_iam_role_policy.jenkins_deploy
  to   = module.platform.aws_iam_role_policy.jenkins_deploy
}

moved {
  from = aws_iam_role_policy.jenkins_state
  to   = module.platform.aws_iam_role_policy.jenkins_state
}

moved {
  from = aws_iam_role_policy.jenkins_frontend_assets
  to   = module.platform.aws_iam_role_policy.jenkins_frontend_assets
}

moved {
  from = aws_iam_role.jenkins_controller
  to   = module.platform.aws_iam_role.jenkins_controller
}

moved {
  from = aws_iam_instance_profile.jenkins_controller
  to   = module.platform.aws_iam_instance_profile.jenkins_controller
}

moved {
  from = aws_iam_role_policy_attachment.controller_ssm
  to   = module.platform.aws_iam_role_policy_attachment.controller_ssm
}
