import dotenv from 'dotenv'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const serviceRoot = resolve(fileURLToPath(new URL('..', import.meta.url)))

dotenv.config({
  path: resolve(serviceRoot, '.env'),
  override: process.env.NODE_ENV !== 'production',
})
