// src/lib/mongodb.js
import mongoose from 'mongoose'

let isConnected = false

export async function connectToDb() {
  if (isConnected) return
  if (!process.env.MONGODB_URI) throw new Error('No MongoDB URI found')

  const db = await mongoose.connect(process.env.MONGODB_URI)
  isConnected = !!db
}

const userSchema = new mongoose.Schema({
  email: { type: String, unique: true, required: true },
  password: { type: String, required: true },
  createdAt: Date
})

export const User = mongoose.models.User || mongoose.model('User', userSchema)