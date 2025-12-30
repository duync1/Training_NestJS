export const config = {
  // Server
  port: parseInt(process.env.PORT || '3000', 10),

  // Database
  database: {
    type: 'mysql' as const,
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT || '4306', 10),
    username: process.env.DB_USERNAME || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'nestjs',
    synchronize: process.env.DB_SYNC === 'true' || true,
  },

  // JWT
  jwt: {
    secret: process.env.JWT_SECRET || 'your-secret-key-change-in-production',
    expiresIn: process.env.JWT_EXPIRES_IN || '24h',
  },

  // CORS
  cors: {
    enabled: process.env.CORS_ENABLED === 'true' || true,
  },
};
