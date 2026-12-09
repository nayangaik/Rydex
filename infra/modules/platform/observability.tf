# Rydex Observability component.

resource "aws_cloudwatch_log_group" "services" {
  for_each          = toset(["auth", "gateway"])
  name              = "/ecs/${local.name}/${each.key}"
  retention_in_days = var.config.environment == "prod" ? 90 : 14
  kms_key_id        = aws_kms_key.data.arn
  tags              = { Name = "${local.name}-${each.key}" }
}

resource "aws_cloudwatch_log_group" "jenkins" {
  name              = "/${local.name}/jenkins"
  retention_in_days = var.config.environment == "prod" ? 90 : 30
  kms_key_id        = aws_kms_key.data.arn
}

resource "aws_cloudwatch_metric_alarm" "ecs_cpu" {
  for_each            = toset(["auth", "gateway"])
  alarm_name          = "${local.name}-${each.key}-high-cpu"
  comparison_operator = "GreaterThanThreshold"
  evaluation_periods  = 2
  metric_name         = "CPUUtilization"
  namespace           = "AWS/ECS"
  period              = 300
  statistic           = "Average"
  threshold           = 80
  dimensions = {
    ClusterName = aws_ecs_cluster.main.name
    ServiceName = "${local.name}-${each.key}"
  }
  treat_missing_data = "notBreaching"
  tags               = { Name = "${local.name}-${each.key}-high-cpu" }
}

resource "aws_cloudwatch_event_bus" "domain" {
  name = "${local.name}-domain-events"
  tags = { Name = "${local.name}-domain-events" }
}
