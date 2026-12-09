/** Install a component from its lockfile and run its declared CI commands. Call inside dir(componentPath). */
def call(List<String> commands) {
  sh 'npm ci'
  commands.each { command -> sh command }
}
