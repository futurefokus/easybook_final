const { ObjectId } = require('mongodb');
const { getDb } = require('../../database/db');
const { HOTEL_SEED_DATA } = require('../config/seedData');
const { findUserByEmail, createUser } = require('../models/userModel');

const ensureHotelsSeed = async ({ minimumHotels = 20 }) => {
  const db = getDb();
  const hotelsCollection = db.collection('hotels');

  const count = await hotelsCollection.countDocuments();
  if (count < minimumHotels) {
    const need = minimumHotels - count;
    const now = new Date();
    const docs = HOTEL_SEED_DATA.slice(0, need).map((hotel) => ({
      ...hotel,
      createdBy: null,
      createdAt: now,
      updatedAt: now
    }));

    if (docs.length > 0) {
      await hotelsCollection.insertMany(docs);
      console.log(`Seeded ${docs.length} hotels.`);
    }
  }

  await hotelsCollection.updateMany(
    { address: { $exists: false } },
    { $set: { address: 'Address details available on request' } }
  );
  await hotelsCollection.updateMany(
    { rating: { $exists: false } },
    { $set: { rating: 4.0 } }
  );
  await hotelsCollection.updateMany(
    { ratingVotes: { $exists: false } },
    { $set: { ratingVotes: 0 } }
  );
  await hotelsCollection.updateMany(
    { ratingTotal: { $exists: false } },
    { $set: { ratingTotal: 0 } }
  );
  await hotelsCollection.updateMany(
    { available_rooms: { $exists: false } },
    { $set: { available_rooms: 5 } }
  );
  await hotelsCollection.updateMany(
    { amenities: { $exists: false } },
    { $set: { amenities: ['Wi-Fi', 'Breakfast'] } }
  );
  await hotelsCollection.updateMany(
    { imageUrl: { $exists: false } },
    { $set: { imageUrl: 'https://picsum.photos/seed/easybook-hotel/1200/800' } }
  );
  await hotelsCollection.updateMany(
    { createdAt: { $exists: false } },
    { $set: { createdAt: new Date() } }
  );
  await hotelsCollection.updateMany(
    { updatedAt: { $exists: false } },
    { $set: { updatedAt: new Date() } }
  );
};

const syncHotelCatalogFromSeed = async () => {
  const db = getDb();
  const hotels = db.collection('hotels');

  for (const seedHotel of HOTEL_SEED_DATA) {
    await hotels.updateOne(
      { location: seedHotel.location, address: seedHotel.address },
      {
        $set: {
          title: seedHotel.title,
          description: seedHotel.description,
          price_per_night: seedHotel.price_per_night,
          rating: seedHotel.rating,
          available_rooms: seedHotel.available_rooms,
          amenities: seedHotel.amenities,
          imageUrl: seedHotel.imageUrl,
          updatedAt: new Date()
        }
      }
    );
  }
};

const ensureUsersSeed = async ({ adminEmail, adminPassword, demoEmail, demoPassword }) => {
  if (adminEmail && adminPassword) {
    const adminUser = await findUserByEmail(adminEmail);
    if (!adminUser) {
      await createUser({
        email: adminEmail,
        password: adminPassword,
        role: 'admin'
      });
      console.log(`Seeded admin user: ${adminEmail}`);
    }
  }

  if (demoEmail && demoPassword) {
    const demoUser = await findUserByEmail(demoEmail);
    if (!demoUser) {
      await createUser({
        email: demoEmail,
        password: demoPassword,
        role: 'user'
      });
      console.log(`Seeded demo user: ${demoEmail}`);
    }
  }
};

const normalizeLegacyUsers = async () => {
  const db = getDb();
  const users = db.collection('users');

  const legacyUsers = await users.find({
    $or: [
      { email: { $exists: false } },
      { email: '' },
      { email: null }
    ]
  }).toArray();

  for (const user of legacyUsers) {
    const localPart = String(`user-${user._id}`)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '.')
      .replace(/(^\.|\.$)/g, '') || `user-${user._id}`;

    let candidate = `${localPart}@legacy.easybook.local`;
    let suffix = 1;

    while (await users.findOne({ _id: { $ne: user._id }, email: candidate })) {
      candidate = `${localPart}.${suffix}@legacy.easybook.local`;
      suffix += 1;
    }

    await users.updateOne(
      { _id: user._id },
      {
        $set: {
          email: candidate,
          updatedAt: new Date()
        }
      }
    );
  }
};

const buildSeedBookings = ({ hotels, users, required }) => {
  if (hotels.length === 0 || users.length === 0 || required <= 0) {
    return [];
  }

  const now = new Date();
  const preferredUsers = users.filter((user) => user.role === 'user');
  const pool = preferredUsers.length > 0 ? preferredUsers : users;

  return Array.from({ length: required }).map((_, index) => {
    const hotel = hotels[index % hotels.length];
    const user = pool[index % pool.length];
    const checkInDate = new Date(now.getTime() + (index + 3) * 24 * 60 * 60 * 1000);
    const checkOutDate = new Date(checkInDate.getTime() + (2 + (index % 4)) * 24 * 60 * 60 * 1000);

    const toIso = (date) => date.toISOString().slice(0, 10);

    return {
      userId: new ObjectId(user._id),
      hotelId: new ObjectId(hotel._id),
      checkIn: toIso(checkInDate),
      checkOut: toIso(checkOutDate),
      guests: (index % 4) + 1,
      status: index % 5 === 0 ? 'cancelled' : 'confirmed',
      notes: index % 3 === 0 ? 'Late arrival requested.' : '',
      createdAt: now,
      updatedAt: now
    };
  });
};

const ensureBookingsSeed = async ({ minimumBookings = 24 }) => {
  const db = getDb();
  const bookingsCollection = db.collection('bookings');

  const currentCount = await bookingsCollection.countDocuments();
  if (currentCount >= minimumBookings) {
    return;
  }

  const [hotels, users] = await Promise.all([
    db.collection('hotels').find({}, { projection: { _id: 1 } }).toArray(),
    db.collection('users').find({}, { projection: { _id: 1, role: 1 } }).toArray()
  ]);

  const required = minimumBookings - currentCount;
  const docs = buildSeedBookings({ hotels, users, required });
  if (docs.length > 0) {
    await bookingsCollection.insertMany(docs);
    console.log(`Seeded ${docs.length} bookings.`);
  }
};

const dropLegacyUsernameIndexes = async () => {
  const db = getDb();
  const usersCollection = db.collection('users');
  const userIndexes = await usersCollection.indexes();

  const legacyIndexNames = userIndexes
    .filter((index) =>
      index
      && index.name !== '_id_'
      && index.key
      && Object.prototype.hasOwnProperty.call(index.key, 'username')
    )
    .map((index) => index.name);

  for (const indexName of legacyIndexNames) {
    await usersCollection.dropIndex(indexName);
  }
};

const ensureIndexes = async () => {
  const db = getDb();
  const usersCollection = db.collection('users');

  // Legacy projects could have one or more indexes that include username.
  // Username is no longer used and these indexes break email-only registration.
  await dropLegacyUsernameIndexes();

  await Promise.all([
    usersCollection.createIndex({ email: 1 }, { unique: true, sparse: true }),
    db.collection('hotels').createIndex({ location: 1 }),
    db.collection('hotels').createIndex({ price_per_night: 1 }),
    db.collection('contact_requests').createIndex({ createdAt: -1 }),
    db.collection('bookings').createIndex({ userId: 1, createdAt: -1 }),
    db.collection('bookings').createIndex({ hotelId: 1, createdAt: -1 })
  ]);
};

const ensureSeedData = async (env) => {
  await ensureHotelsSeed({ minimumHotels: 20 });
  await syncHotelCatalogFromSeed();
  await dropLegacyUsernameIndexes();
  await ensureUsersSeed({
    adminEmail: env.adminEmail,
    adminPassword: env.adminPassword,
    demoEmail: env.demoEmail,
    demoPassword: env.demoPassword
  });
  await normalizeLegacyUsers();
  await ensureBookingsSeed({ minimumBookings: 24 });
  await ensureIndexes();
};

const ensureStartupMaintenance = async () => {
  await ensureIndexes();
};

module.exports = {
  ensureSeedData,
  ensureStartupMaintenance
};
