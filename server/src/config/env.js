// One place for configuration, read from the environment (.env in development).
export const env = {
  port: Number(process.env.PORT ?? 5050),
  nodeEnv: process.env.NODE_ENV ?? 'development',
  mongoUri: process.env.MONGODB_URI ?? 'mongodb://127.0.0.1:27017/libelli',
  clientOrigins: (process.env.CLIENT_ORIGIN ?? 'http://localhost:5174').split(',').map(s => s.trim()),
  adminKey: process.env.ADMIN_KEY ?? '',
}
export const isProd = env.nodeEnv === 'production'
