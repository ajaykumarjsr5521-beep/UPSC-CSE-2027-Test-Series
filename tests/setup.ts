// Runs before each test file (before its imports are evaluated).
process.env.DATABASE_URL =
  process.env.TEST_DATABASE_URL ?? "postgresql://upsc:upsc_dev_password@localhost:5433/upsc_test?schema=public";
process.env.APP_URL = "http://localhost:3000";
process.env.SESSION_SECRET = "test-session-secret-0123456789";
process.env.CRON_SECRET = "test-cron-secret";
process.env.EMAIL_TRANSPORT = "console";
process.env.PAYMENT_PROVIDER = "sandbox";
process.env.SANDBOX_PAYMENT_SECRET = "test-sandbox-secret";
