//pages/signup.js

import { useRouter } from 'next/router'

export default function SignupPage() {
  const router = useRouter()

  const handleSubmit = async (e) => {
    e.preventDefault()
    const email = e.target.email.value
    const password = e.target.password.value

    // Implement your signup logic here:
    // e.g., fetch('/api/signup', { method: 'POST', body: JSON.stringify({ email, password }) })
    // On success:
    alert('Signed up successfully, please login now.')
    router.push('/')
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form onSubmit={handleSubmit} className="bg-white p-8 shadow rounded space-y-4">
        <h1 className="text-xl font-semibold">Sign Up</h1>
        <input
          type="email"
          name="email"
          placeholder="Email"
          required
          className="w-full border p-2 rounded"
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          required
          className="w-full border p-2 rounded"
        />
        <button
          type="submit"
          className="bg-green-600 text-white py-2 px-4 rounded hover:bg-green-700"
        >
          Sign Up
        </button>
      </form>
    </div>
  )
}