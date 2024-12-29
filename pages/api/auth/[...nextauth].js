// pages/api/auth/【...nextauth】.js
import NextAuth from 'next-auth'
import CredentialsProvider from 'next-auth/providers/credentials'
import { findUser, verifyPassword } from '../../../lib/auth'

export default NextAuth({
  providers: [
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        email: { label: 'Email', type: 'email', placeholder: 'Email' },
        password: { label: 'Password', type: 'password' }
      },
      async authorize(credentials) {
        const user = await findUser(credentials.email)
        if (!user) return null
        const isValid = await verifyPassword(credentials.password, user.password)
        if (!isValid) return null
        return { id: user._id.toString(), email: user.email }
      }
    })
  ],
  session: { strategy: 'jwt' },
  callbacks: {
    async jwt({ token, user }) {
      if (user) token.user = user
      return token
    },
    async session({ session, token }) {
      if (token?.user) session.user = token.user
      return session
    }
  }
})
