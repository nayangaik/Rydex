# Rydex Locals component.

locals {
  name = "${var.config.project_name}-${var.config.environment}"
  azs  = slice(data.aws_availability_zones.available.names, 0, var.config.availability_zone_count)

  public_subnets = {
    for index, az in local.azs : az => cidrsubnet(var.config.vpc_cidr, 8, index)
  }
  app_subnets = {
    for index, az in local.azs : az => cidrsubnet(var.config.vpc_cidr, 8, index + var.config.availability_zone_count)
  }
  data_subnets = {
    for index, az in local.azs : az => cidrsubnet(var.config.vpc_cidr, 8, index + (2 * var.config.availability_zone_count))
  }

  common_tags = merge(var.config.tags, {
    Project     = var.config.project_name
    Environment = var.config.environment
    ManagedBy   = "Terraform"
  })

  route53_zone_id = var.config.create_route53_zone ? aws_route53_zone.public[0].zone_id : var.config.route53_zone_id
  route53_zone_name = var.config.create_route53_zone ? aws_route53_zone.public[0].name : (
    var.config.route53_zone_id != "" ? data.aws_route53_zone.existing[0].name : ""
  )

  auth_image_uri    = "${aws_ecr_repository.services["auth"].repository_url}:bootstrap"
  gateway_image_uri = "${aws_ecr_repository.services["gateway"].repository_url}:bootstrap"

  auth_secrets = var.config.auth_runtime_secret_arn == "" ? [] : [
    for key in ["OTP_HASH_SECRET", "JWT_PRIVATE_KEY", "JWT_ISSUER", "JWT_AUDIENCE", "EMAIL", "EMAIL_PASS"] : {
      name      = key
      valueFrom = "${var.config.auth_runtime_secret_arn}:${key}::"
    }
  ]
}
