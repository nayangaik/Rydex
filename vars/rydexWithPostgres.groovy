/** Run a closure against a short-lived PostgreSQL database; always remove its container and network. */
def call(String name, String schema, Closure body) {
  def suffix = (env.BUILD_TAG ?: env.BUILD_NUMBER ?: 'ci').replaceAll('[^A-Za-z0-9_.-]', '-').take(35)
  def network = "rydex-${name}-${suffix}"
  def database = "${network}-db"
  sh "docker network create '${network}'"
  try {
    sh "docker run --detach --name '${database}' --network '${network}' --network-alias ci-postgres --publish 127.0.0.1::5432 --env POSTGRES_DB=ci --env POSTGRES_USER=ci --env POSTGRES_PASSWORD=ci postgres:16-alpine"
    sh "for i in \$(seq 1 60); do docker exec '${database}' pg_isready -U ci -d ci && exit 0; sleep 2; done; docker logs '${database}'; exit 1"
    def hostPort = sh(script: "docker port '${database}' 5432/tcp | sed 's/.*://'", returnStdout: true).trim()
    if (!hostPort.isInteger()) error("Could not determine the disposable PostgreSQL port for ${name}.")
    withEnv([
      "DATABASE_URL=postgresql://ci:ci@127.0.0.1:${hostPort}/ci?schema=${schema}",
      "CI_DOCKER_NETWORK=${network}",
      "CI_DOCKER_DATABASE_URL=postgresql://ci:ci@ci-postgres:5432/ci?schema=${schema}"
    ]) {
      body.call()
    }
  } finally {
    sh "docker ps -aq --filter network='${network}' | xargs -r docker rm --force >/dev/null 2>&1 || true; docker network rm '${network}' >/dev/null 2>&1 || true"
  }
}
