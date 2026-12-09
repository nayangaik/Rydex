provider "aws" {
  region = var.aws_region
  default_tags {
    tags = local.common_tags
  }
}

# CloudFront-scoped WAF resources must be managed in us-east-1.
provider "aws" {
  alias  = "use1"
  region = "us-east-1"
  default_tags {
    tags = local.common_tags
  }
}

provider "random" {}
