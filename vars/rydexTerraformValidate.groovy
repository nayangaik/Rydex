/** Validate Terraform only after real configuration has been added. */
def call() {
  sh '''
    if find infra -name '*.tf' -type f -size +0c | grep -q .; then
      terraform fmt -check -recursive infra
      terraform -chdir=infra init -backend=false -input=false
      terraform -chdir=infra validate
    else
      echo "Terraform validation skipped: infra contains scaffold files only."
    fi
  '''
}
