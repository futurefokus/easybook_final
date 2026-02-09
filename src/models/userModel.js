const bcrypt = require('bcrypt');
const { ObjectId } = require('mongodb');
const { getDb } = require('../../database/db');

const USER_COLLECTION = 'users';

const getUsersCollection = () => getDb().collection(USER_COLLECTION);

const normalizeEmail = (email) => String(email || '').trim().toLowerCase();

const findUserByEmail = async (email) => {
  const cleanEmail = normalizeEmail(email);
  if (!cleanEmail) return null;
  return getUsersCollection().findOne({ email: cleanEmail });
};

const findUserById = async (id) => {
  if (!ObjectId.isValid(id)) return null;
  return getUsersCollection().findOne({ _id: new ObjectId(id) });
};

const createUser = async ({ email, password, role = 'user' }) => {
  const passwordHash = await bcrypt.hash(password, 12);
  const cleanEmail = normalizeEmail(email);

  if (!cleanEmail) {
    throw new Error('Email is required');
  }

  const result = await getUsersCollection().insertOne({
    email: cleanEmail,
    passwordHash,
    role,
    createdAt: new Date(),
    updatedAt: new Date()
  });

  return result.insertedId;
};

const upsertUser = async ({ email, password, role = 'user' }) => {
  const passwordHash = await bcrypt.hash(password, 12);
  const cleanEmail = normalizeEmail(email);

  if (!cleanEmail) {
    throw new Error('Email is required');
  }

  await getUsersCollection().updateOne(
    { email: cleanEmail },
    {
      $set: {
        email: cleanEmail,
        passwordHash,
        role,
        updatedAt: new Date()
      },
      $setOnInsert: {
        createdAt: new Date()
      }
    },
    { upsert: true }
  );
};

const listUsers = async () => getUsersCollection().find({}, { projection: { passwordHash: 0 } }).toArray();

module.exports = {
  USER_COLLECTION,
  findUserByEmail,
  findUserById,
  createUser,
  upsertUser,
  listUsers
};
