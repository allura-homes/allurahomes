import { neon, type NeonQueryFunction } from '@neondatabase/serverless'

// Create a reusable SQL client for Neon database
// Use lazy initialization to allow module loading during build without DATABASE_URL
let _sql: NeonQueryFunction<boolean, boolean> | null = null

function getSql(): NeonQueryFunction<boolean, boolean> {
  if (!_sql) {
    if (!process.env.DATABASE_URL) {
      throw new Error('DATABASE_URL environment variable is not configured')
    }
    _sql = neon(process.env.DATABASE_URL)
  }
  return _sql
}

// Export a Proxy that lazily initializes the connection
export const sql = new Proxy({} as NeonQueryFunction<boolean, boolean>, {
  get(target, prop) {
    return getSql()[prop as keyof NeonQueryFunction<boolean, boolean>]
  },
  apply(target, thisArg, args) {
    return getSql().apply(thisArg, args as any)
  }
})
