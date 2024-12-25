import { signIn } from 'next-auth/react'
import { useRouter } from 'next/router'

export default function IndexPage() {
  const router = useRouter()

  const handleSubmit = async (e) => {
    e.preventDefault()
    const email = e.target.email.value
    const password = e.target.password.value

    // Call your credentials provider signIn
    const result = await signIn('credentials', {
      redirect: false,
      email,
      password,
    })

    if (!result.error) {
      router.push('/dashboard')
    } else {
      alert('Login failed')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form onSubmit={handleSubmit} className="bg-white p-8 shadow rounded space-y-4">
        <h1 className="text-xl font-semibold">Login</h1>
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
          className="bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700"
        >
          Sign In
        </button>
        <p className="text-sm text-gray-600">
          Don’t have an account?{' '}
          <a href="/signup" className="text-blue-600 hover:text-blue-800">Sign Up</a>
        </p>
      </form>
    </div>
  )
}