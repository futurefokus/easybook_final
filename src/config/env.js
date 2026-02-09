require('dotenv').config();

const parseNumber = (value, fallback) => {
  const number = Number(value);
  return Number.isFinite(number) ? number : fallback;
};

const nodeEnv = process.env.NODE_ENV || 'development';
const isProduction = nodeEnv === 'production';
const port = parseNumber(process.env.PORT, 3000);

const mongoUri = process.env.MONGO_URI;
const sessionSecret = process.env.SESSION_SECRET;

const adminEmail = (process.env.ADMIN_EMAIL || '').trim().toLowerCase();
const adminPassword = process.env.ADMIN_PASSWORD || '';
const demoEmail = (process.env.DEMO_EMAIL || '').trim().toLowerCase();
const demoPassword = process.env.DEMO_PASSWORD || '';

const validationErrors = [];

if (!mongoUri) {
  validationErrors.push('MONGO_URI is required.');
}

if (!sessionSecret || sessionSecret.length < 12) {
  validationErrors.push('SESSION_SECRET is required and must be at least 12 characters.');
}

if ((demoEmail && !demoPassword) || (!demoEmail && demoPassword)) {
  validationErrors.push('DEMO_EMAIL and DEMO_PASSWORD must be provided together.');
}

if (adminPassword && adminPassword.length < 8) {
  validationErrors.push('ADMIN_PASSWORD must be at least 8 characters when provided.');
}

if (demoPassword && demoPassword.length < 8) {
  validationErrors.push('DEMO_PASSWORD must be at least 8 characters when provided.');
}

if (validationErrors.length > 0) {
  throw new Error(`Environment validation failed: ${validationErrors.join(' ')}`);
}

module.exports = {
  env: {
    appName: 'EasyBooking',
    nodeEnv,
    isProduction,
    port,
    mongoUri,
    sessionSecret,
    adminEmail,
    adminPassword,
    demoEmail,
    demoPassword,
    hotelsPageSize: parseNumber(process.env.HOTELS_PAGE_SIZE, 6),
    hotelsPageMaxSize: parseNumber(process.env.HOTELS_PAGE_MAX_SIZE, 20),
    bookingsPageSize: parseNumber(process.env.BOOKINGS_PAGE_SIZE, 8),
    bookingsPageMaxSize: parseNumber(process.env.BOOKINGS_PAGE_MAX_SIZE, 25)
  }
};
