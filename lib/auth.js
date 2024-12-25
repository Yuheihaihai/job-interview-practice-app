// lib/auth.js
import { MongoClient } from 'mongodb'
import bcrypt from 'bcryptjs'

let client
let clientPromise

async function connectToDB() {
  if (!client) {
    client = new MongoClient(process.env.MONGODB_URI)
    clientPromise = client.connect()
  }
  await clientPromise
  return client.db()
}

async function findUser(email) {
  const db = await connectToDB()
  const user = await db.collection('users').findOne({ email })
  return user
}

async function verifyPassword(password, hashedPassword) {
  return bcrypt.compare(password, hashedPassword)
}

export { connectToDB, findUser, verifyPassword }