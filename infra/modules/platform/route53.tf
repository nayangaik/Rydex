# Rydex Route53 component.

data "aws_route53_zone" "existing" {
  count        = var.config.route53_zone_id != "" ? 1 : 0
  zone_id      = var.config.route53_zone_id
  private_zone = false
}

resource "aws_route53_zone" "public" {
  count   = var.config.create_route53_zone ? 1 : 0
  name    = var.config.route53_zone_name
  comment = "${local.name} public DNS zone"
  tags    = { Name = "${local.name}-public-zone" }
}

resource "aws_route53_record" "app" {
  count   = var.config.route53_record_name != "" ? 1 : 0
  zone_id = local.route53_zone_id
  name    = var.config.route53_record_name
  type    = "A"

  alias {
    name                   = var.config.enable_cloudfront ? aws_cloudfront_distribution.main[0].domain_name : aws_lb.main.dns_name
    zone_id                = var.config.enable_cloudfront ? "Z2FDTNDATAQYW2" : aws_lb.main.zone_id
    evaluate_target_health = var.config.enable_cloudfront ? false : true
  }

  lifecycle {
    precondition {
      condition     = endswith(lower(format("%s.", trimsuffix(var.config.route53_record_name, "."))), lower(local.route53_zone_name))
      error_message = "route53_record_name must be inside the selected public hosted zone."
    }
  }
}

resource "aws_route53_record" "app_aaaa" {
  count   = var.config.route53_record_name != "" && var.config.enable_cloudfront ? 1 : 0
  zone_id = local.route53_zone_id
  name    = var.config.route53_record_name
  type    = "AAAA"

  alias {
    name                   = aws_cloudfront_distribution.main[0].domain_name
    zone_id                = "Z2FDTNDATAQYW2"
    evaluate_target_health = false
  }
}
