/** Return the deployable components and infrastructure affected by changed paths. */
def call(List<String> changedPaths) {
  def components = [
    FRONTEND: ['rydex/'],
    AUTH: ['backend/auth-service/'],
    GATEWAY: ['backend/gateway/'],
    USER: ['backend/user-service/'],
    BOOKING: ['backend/booking-service/'],
    VENDOR: ['backend/vendor-service/'],
    LOCATION: ['backend/location-service/'],
    NOTIFICATION: ['backend/notification-service/'],
    ADMIN: ['backend/admin-service/'],
    SOCKET: ['socketServer/']
  ]
  def affected = components.collectEntries { key, prefixes ->
    [(key): changedPaths.any { path -> prefixes.any { path.startsWith(it) } }]
  }

  // Keep this consumer list aligned with actual imports between shared packages and services.
  def consumers = [
    'backend/shared/internal-client/': ['AUTH'],
    'backend/shared/gateway-client/': ['GATEWAY'],
    'backend/shared/common/': ['AUTH', 'GATEWAY']
  ]
  consumers.each { prefix, users ->
    if (changedPaths.any { it.startsWith(prefix) }) users.each { affected[it] = true }
  }

  def globalBuildChange = changedPaths.any {
    it in ['package.json', 'package-lock.json', '.npmrc'] ||
      it.startsWith('jenkins/') || it.startsWith('vars/') || it.startsWith('src/') || it == 'Jenkinsfile'
  }
  if (globalBuildChange) affected.keySet().each { affected[it] = true }
  affected.INFRA = changedPaths.any { it.startsWith('infra/') }
  return affected
}
