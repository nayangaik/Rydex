output "state_bucket_name" {
  description = "S3 bucket name for the Rydex Terraform state backend."
  value       = aws_s3_bucket.terraform_state.bucket
}
