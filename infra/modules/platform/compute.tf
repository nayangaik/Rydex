# Rydex Compute component.

resource "aws_ecs_cluster" "main" {
  name = local.name
  setting {
    name  = "containerInsights"
    value = "enabled"
  }
  tags = { Name = local.name }
}

resource "aws_service_discovery_private_dns_namespace" "main" {
  name        = "${var.config.environment}.rydex.local"
  description = "Private Rydex service discovery namespace."
  vpc         = aws_vpc.main.id
  tags        = { Name = "${local.name}-service-discovery" }
}

resource "aws_service_discovery_service" "auth" {
  name = "auth"
  dns_config {
    namespace_id   = aws_service_discovery_private_dns_namespace.main.id
    routing_policy = "MULTIVALUE"
    dns_records {
      ttl  = 10
      type = "A"
    }
  }
  health_check_custom_config { failure_threshold = 1 }
}

resource "aws_ecs_task_definition" "auth" {
  family                   = "${local.name}-auth"
  network_mode             = "awsvpc"
  requires_compatibilities = ["FARGATE"]
  cpu                      = var.config.ecs_cpu
  memory                   = var.config.ecs_memory
  execution_role_arn       = aws_iam_role.ecs_execution.arn
  task_role_arn            = aws_iam_role.auth_task.arn
  container_definitions = jsonencode([{
    name      = "auth"
    image     = local.auth_image_uri
    essential = true
    portMappings = [{ containerPort = 5001, hostPort = 5001, protocol = "tcp" }]
    environment = [
      { name = "NODE_ENV", value = "production" },
      { name = "PORT", value = "5001" }
    ]
    secrets = concat([
      { name = "DATABASE_URL", valueFrom = "${aws_secretsmanager_secret.database_url.arn}:DATABASE_URL::" }
    ], local.auth_secrets)
    healthCheck = {
      command     = ["CMD-SHELL", "node -e \"fetch('http://127.0.0.1:5001/health').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))\""]
      interval    = 30
      timeout     = 5
      retries     = 3
      startPeriod = 60
    }
    logConfiguration = {
      logDriver = "awslogs"
      options = {
        "awslogs-group"         = aws_cloudwatch_log_group.services["auth"].name
        "awslogs-region"        = var.config.aws_region
        "awslogs-stream-prefix" = "ecs"
      }
    }
  }])
  tags = { Name = "${local.name}-auth" }
}

resource "aws_ecs_task_definition" "gateway" {
  family                   = "${local.name}-gateway"
  network_mode             = "awsvpc"
  requires_compatibilities = ["FARGATE"]
  cpu                      = var.config.ecs_cpu
  memory                   = var.config.ecs_memory
  execution_role_arn       = aws_iam_role.ecs_execution.arn
  task_role_arn            = aws_iam_role.gateway_task.arn
  container_definitions = jsonencode([{
    name      = "gateway"
    image     = local.gateway_image_uri
    essential = true
    portMappings = [{ containerPort = 5000, hostPort = 5000, protocol = "tcp" }]
    environment = [
      { name = "NODE_ENV", value = "production" },
      { name = "PORT", value = "5000" },
      { name = "TRUST_PROXY_HOPS", value = var.config.enable_cloudfront ? "2" : "1" },
      { name = "AUTH_SERVICE_URL", value = "http://auth.${aws_service_discovery_private_dns_namespace.main.name}:5001" }
    ]
    healthCheck = {
      command     = ["CMD-SHELL", "node -e \"fetch('http://127.0.0.1:5000/api/health').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))\""]
      interval    = 30
      timeout     = 5
      retries     = 3
      startPeriod = 30
    }
    logConfiguration = {
      logDriver = "awslogs"
      options = {
        "awslogs-group"         = aws_cloudwatch_log_group.services["gateway"].name
        "awslogs-region"        = var.config.aws_region
        "awslogs-stream-prefix" = "ecs"
      }
    }
  }])
  tags = { Name = "${local.name}-gateway" }
}

resource "aws_ecs_service" "auth" {
  name            = "${local.name}-auth"
  cluster         = aws_ecs_cluster.main.id
  task_definition = aws_ecs_task_definition.auth.arn
  desired_count   = var.config.initial_ecs_desired_count
  launch_type     = "FARGATE"
  platform_version = "LATEST"
  deployment_circuit_breaker {
    enable   = true
    rollback = true
  }
  network_configuration {
    subnets          = [for subnet in aws_subnet.app : subnet.id]
    security_groups  = [aws_security_group.ecs.id]
    assign_public_ip = false
  }
  service_registries { registry_arn = aws_service_discovery_service.auth.arn }
  lifecycle { ignore_changes = [desired_count, task_definition] }
  depends_on = [aws_iam_role_policy_attachment.ecs_execution_managed, aws_iam_role_policy.ecs_execution_secrets]
  tags = { Name = "${local.name}-auth" }
}

resource "aws_ecs_service" "gateway" {
  name            = "${local.name}-gateway"
  cluster         = aws_ecs_cluster.main.id
  task_definition = aws_ecs_task_definition.gateway.arn
  desired_count   = var.config.initial_ecs_desired_count
  launch_type     = "FARGATE"
  platform_version = "LATEST"
  deployment_circuit_breaker {
    enable   = true
    rollback = true
  }
  network_configuration {
    subnets          = [for subnet in aws_subnet.app : subnet.id]
    security_groups  = [aws_security_group.ecs.id]
    assign_public_ip = false
  }
  load_balancer {
    target_group_arn = aws_lb_target_group.gateway.arn
    container_name   = "gateway"
    container_port   = 5000
  }
  lifecycle { ignore_changes = [desired_count, task_definition] }
  depends_on = [aws_lb_listener.http, aws_lb_listener.https, aws_lb_listener.http_redirect, aws_lb_listener_rule.cloudfront_origin, aws_lb_listener_rule.socket_http, aws_lb_listener_rule.socket_https, aws_iam_role_policy_attachment.ecs_execution_managed]
  tags = { Name = "${local.name}-gateway" }
}
