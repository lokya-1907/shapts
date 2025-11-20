import dotenv from 'dotenv';

dotenv.config();

export const env = {
  nodeEnv: process.env.NODE_ENV || 'development',
  port: process.env.PORT || 4000,
  mongoUri: process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/shapts',
  jwtSecret: process.env.JWT_SECRET || 'dev-secret',
  jwtExpiry: process.env.JWT_EXPIRY || '1h',
  refreshSecret: process.env.JWT_REFRESH_SECRET || 'dev-refresh-secret',
  refreshExpiry: process.env.JWT_REFRESH_EXPIRY || '7d',
  aesKey: process.env.AES_SECRET || '12345678901234567890123456789012',
  nodemailer: {
    host: process.env.EMAIL_HOST,
    port: process.env.EMAIL_PORT,
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  },
  twilio: {
    sid: process.env.TWILIO_SID,
    authToken: process.env.TWILIO_AUTH_TOKEN,
    from: process.env.TWILIO_FROM
  },
  video: {
    apiKey: process.env.VIDEO_API_KEY || 'demo-video-key'
  }
};

export default env;

