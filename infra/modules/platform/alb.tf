# Rydex Alb component.

resource "aws_lb" "main" {
  name                       = substr("${local.name}-alb", 0, 32)
  internal                   = false
  load_balancer_type         = "application"
  security_groups            = [aws_security_group.alb.id]
  subnets                    = [for subnet in aws_subnet.public : subnet.id]
  drop_invalid_header_fields = true
  idle_timeout               = 300
  enable_deletion_protection = var.config.environment == "prod"
  tags                       = { Name = "${local.name}-alb" }
}

resource "aws_lb_target_group" "gateway" {
  name                 = substr("${local.name}-gateway", 0, 32)
  port                 = 5000
  protocol             = "HTTP"
  target_type          = "ip"
  vpc_id               = aws_vpc.main.id
  deregistration_delay = 30
  health_check {
    enabled             = true
    path                = "/api/health"
    matcher             = "200-399"
    interval            = 30
    healthy_threshold   = 2
    unhealthy_threshold = 3
  }
  tags = { Name = "${local.name}-gateway" }
}

resource "aws_lb_target_group" "socket" {
  name                 = substr("${local.name}-socket", 0, 32)
  port                 = 5000
  protocol             = "HTTP"
  target_type          = "ip"
  vpc_id               = aws_vpc.main.id
  deregistration_delay = 30
  health_check {
    enabled             = true
    path                = "/health"
    matcher             = "200-399"
    interval            = 30
    healthy_threshold   = 2
    unhealthy_threshold = 3
  }
  tags = { Name = "${local.name}-socket" }
}

resource "aws_lb_listener" "http" {
  count             = var.config.certificate_arn == "" || var.config.enable_cloudfront ? 1 : 0
  load_balancer_arn = aws_lb.main.arn
  port              = 80
  protocol          = "HTTP"
  dynamic "default_action" {
    for_each = var.config.enable_cloudfront ? [] : [1]
    content {
      type             = "forward"
      target_group_arn = aws_lb_target_group.gateway.arn
    }
  }
  dynamic "default_action" {
    for_each = var.config.enable_cloudfront ? [1] : []
    content {
      type = "fixed-response"
      fixed_response {
        content_type = "text/plain"
        message_body = "Forbidden"
        status_code  = "403"
      }
    }
  }
}

resource "aws_lb_listener_rule" "cloudfront_origin" {
  count        = var.config.enable_cloudfront ? 1 : 0
  listener_arn = aws_lb_listener.http[0].arn
  priority     = 20
  action {
    type             = "forward"
    target_group_arn = aws_lb_target_group.gateway.arn
  }
  condition {
    http_header {
      http_header_name = "X-Rydex-Origin-Verify"
      values           = [var.cloudfront_origin_header_secret]
    }
  }
}

resource "aws_lb_listener_rule" "socket_http" {
  count        = var.config.certificate_arn == "" || var.config.enable_cloudfront ? 1 : 0
  listener_arn = aws_lb_listener.http[0].arn
  priority     = 10
  action {
    type             = "forward"
    target_group_arn = aws_lb_target_group.socket.arn
  }
  condition {
    path_pattern { values = ["/socket.io/*"] }
  }
  dynamic "condition" {
    for_each = var.config.enable_cloudfront ? [1] : []
    content {
      http_header {
        http_header_name = "X-Rydex-Origin-Verify"
        values           = [var.cloudfront_origin_header_secret]
      }
    }
  }
}

resource "aws_lb_listener_rule" "socket_https" {
  count        = var.config.certificate_arn != "" && !var.config.enable_cloudfront ? 1 : 0
  listener_arn = aws_lb_listener.https[0].arn
  priority     = 10
  action {
    type             = "forward"
    target_group_arn = aws_lb_target_group.socket.arn
  }
  condition {
    path_pattern { values = ["/socket.io/*"] }
  }
}

resource "aws_lb_listener" "https" {
  count             = var.config.certificate_arn != "" && !var.config.enable_cloudfront ? 1 : 0
  load_balancer_arn = aws_lb.main.arn
  port              = 443
  protocol          = "HTTPS"
  certificate_arn   = var.config.certificate_arn
  ssl_policy        = "ELBSecurityPolicy-TLS13-1-2-2021-06"
  default_action {
    type             = "forward"
    target_group_arn = aws_lb_target_group.gateway.arn
  }
}

resource "aws_lb_listener" "http_redirect" {
  count             = var.config.certificate_arn != "" && !var.config.enable_cloudfront ? 1 : 0
  load_balancer_arn = aws_lb.main.arn
  port              = 80
  protocol          = "HTTP"
  default_action {
    type = "redirect"
    redirect {
      port        = "443"
      protocol    = "HTTPS"
      status_code = "HTTP_301"
    }
  }
}

resource "aws_wafv2_web_acl" "alb" {
  name        = "${local.name}-web-acl"
  description = "Managed common protections and per-IP rate control for Rydex ALB."
  scope       = "REGIONAL"
  default_action { allow {} }
  visibility_config {
    cloudwatch_metrics_enabled = true
    metric_name                = "${local.name}-web-acl"
    sampled_requests_enabled   = true
  }
  rule {
    name     = "AWSManagedCommonRules"
    priority = 10
    override_action { none {} }
    statement {
      managed_rule_group_statement {
        name        = "AWSManagedRulesCommonRuleSet"
        vendor_name = "AWS"
      }
    }
    visibility_config {
      cloudwatch_metrics_enabled = true
      metric_name                = "common-rules"
      sampled_requests_enabled   = true
    }
  }
  rule {
    name     = "RateLimit"
    priority = 20
    action { block {} }
    statement {
      rate_based_statement {
        limit              = 2000
        aggregate_key_type = "IP"
        forwarded_ip_config {
          header_name       = "X-Forwarded-For"
          fallback_behavior = "MATCH"
        }
      }
    }
    visibility_config {
      cloudwatch_metrics_enabled = true
      metric_name                = "rate-limit"
      sampled_requests_enabled   = true
    }
  }
  tags = { Name = "${local.name}-web-acl" }
}

resource "aws_wafv2_web_acl_association" "alb" {
  resource_arn = aws_lb.main.arn
  web_acl_arn  = aws_wafv2_web_acl.alb.arn
}
