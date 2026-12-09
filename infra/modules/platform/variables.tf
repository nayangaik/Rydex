variable "config" {
  description = "Root configuration values for the Rydex platform components."
  type        = any
}

variable "cloudfront_origin_header_secret" {
  description = "Sensitive origin-verification header used by the ALB listener."
  type        = string
  sensitive   = true
  default     = ""
}
