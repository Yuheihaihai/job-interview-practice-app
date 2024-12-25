// src/pages/api/auth/signup.js
import { validateEmail, validatePassword } from '../../../src/lib/validateInput'
import { hashPassword } from '../../../src/lib/bcrypt'
import { connectToDb, User } from '../../../src/lib/mongodb'

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end()

  const { email, password } = req.body
  if (!validateEmail(email) || !validatePassword(password)) {
    return res.status(400).json({ success: false, message: 'Invalid email or password.' })
  }

  await connectToDb()
  const exists = await User.findOne({ email }).lean()
  if (exists) {
    return res.status(409).json({ success: false, message: 'User already exists.' })
  }

  const hashed = await hashPassword(password)
  await User.create({ email, password: hashed, createdAt: new Date() })

  return res.status(201).json({ success: true, message: 'Account created successfully!' })
}