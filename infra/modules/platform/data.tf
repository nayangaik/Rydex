# Rydex Data component.

resource "aws_db_subnet_group" "main" {
  name       = "${local.name}-db"
  subnet_ids = [for subnet in aws_subnet.data : subnet.id]
  tags       = { Name = "${local.name}-db" }
}

resource "random_password" "database" {
  length  = 32
  special = false
}

resource "aws_db_instance" "main" {
  identifier                  = "${local.name}-postgres"
  engine                      = "postgres"
  instance_class              = var.config.database_instance_class
  allocated_storage           = var.config.database_allocated_storage_gb
  max_allocated_storage       = var.config.database_max_allocated_storage_gb
  storage_type                = "gp3"
  storage_encrypted           = true
  kms_key_id                  = aws_kms_key.data.arn
  db_name                     = var.config.auth_database_name
  username                    = "rydex_admin"
  password                    = random_password.database.result
  port                        = 5432
  db_subnet_group_name        = aws_db_subnet_group.main.name
  vpc_security_group_ids      = [aws_security_group.database.id]
  publicly_accessible         = false
  multi_az                    = var.config.environment == "prod"
  backup_retention_period     = var.config.environment == "prod" ? 14 : 3
  backup_window               = "03:00-04:00"
  maintenance_window          = "sun:04:00-sun:05:00"
  auto_minor_version_upgrade = true
  deletion_protection         = var.config.environment == "prod"
  skip_final_snapshot         = var.config.environment != "prod"
  final_snapshot_identifier  = var.config.environment == "prod" ? "${local.name}-postgres-final" : null
  copy_tags_to_snapshot       = true
  enabled_cloudwatch_logs_exports = ["postgresql", "upgrade"]
  tags = { Name = "${local.name}-postgres" }

  lifecycle {
    precondition {
      condition = var.config.environment != "prod" || (
        var.config.certificate_arn != "" &&
        var.config.nat_gateway_count == var.config.availability_zone_count &&
        var.config.redis_node_count >= 2 &&
        var.config.auth_runtime_secret_arn != ""
      )
      error_message = "Production requires an ALB certificate, one NAT gateway per AZ, Redis failover nodes, and the Auth runtime secret."
    }
  }
}

resource "aws_secretsmanager_secret" "database_url" {
  name                    = "${local.name}/auth/database-url"
  description             = "Prisma DATABASE_URL for the Auth service."
  kms_key_id              = aws_kms_key.data.arn
  recovery_window_in_days = var.config.environment == "prod" ? 30 : 0
  tags                    = { Name = "${local.name}-auth-database-url" }
}

resource "aws_secretsmanager_secret_version" "database_url" {
  secret_id = aws_secretsmanager_secret.database_url.id
  secret_string = jsonencode({
    DATABASE_URL = "postgresql://rydex_admin:${urlencode(random_password.database.result)}@${aws_db_instance.main.address}:${aws_db_instance.main.port}/${var.config.auth_database_name}?schema=auth"
  })
}

resource "aws_elasticache_subnet_group" "main" {
  name       = "${local.name}-redis"
  subnet_ids = [for subnet in aws_subnet.data : subnet.id]
  tags       = { Name = "${local.name}-redis" }
}

resource "random_password" "redis" {
  length  = 40
  special = false
}

resource "aws_elasticache_replication_group" "main" {
  replication_group_id       = "${var.config.project_name}-${var.config.environment}"
  description                = "${local.name} private Redis cache"
  engine                     = "redis"
  engine_version             = "7.1"
  node_type                  = var.config.redis_node_type
  port                       = 6379
  parameter_group_name       = "default.redis7"
  num_cache_clusters         = var.config.redis_node_count
  automatic_failover_enabled = var.config.redis_node_count > 1
  multi_az_enabled           = var.config.redis_node_count > 1
  subnet_group_name          = aws_elasticache_subnet_group.main.name
  security_group_ids         = [aws_security_group.redis.id]
  at_rest_encryption_enabled = true
  transit_encryption_enabled = true
  auth_token                 = random_password.redis.result
  kms_key_id                 = aws_kms_key.data.arn
  apply_immediately          = var.config.environment != "prod"
  tags                       = { Name = "${local.name}-redis" }
}

resource "aws_secretsmanager_secret" "redis_auth" {
  name                    = "${local.name}/redis/auth-token"
  description             = "ElastiCache Redis AUTH token."
  kms_key_id              = aws_kms_key.data.arn
  recovery_window_in_days = var.config.environment == "prod" ? 30 : 0
  tags                    = { Name = "${local.name}-redis-auth" }
}

resource "aws_secretsmanager_secret_version" "redis_auth" {
  secret_id     = aws_secretsmanager_secret.redis_auth.id
  secret_string = random_password.redis.result
}
