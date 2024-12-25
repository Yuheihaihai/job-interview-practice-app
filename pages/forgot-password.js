// pages/forgot-password.js
// This page allows users to request a password reset email.

export default function ForgotPasswordPage() {
    return (
      <main style={{ maxWidth: '400px', margin: '0 auto', padding: '2rem' }}>
        <h1>Forgot Password</h1>
        <p>Please enter your email address to receive a password reset link.</p>
        <form action="/api/auth/forgot-password" method="post" style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1rem' }}>
          <input type="email" name="email" placeholder="Email" required style={{ padding: '0.5rem' }} />
          <button type="submit" style={{ padding: '0.5rem', backgroundColor: '#333', color: '#fff' }}>Send Reset Link</button>
        </form>
        <p style={{ marginTop: '1rem' }}>
          Remembered your password? <a href="/">Login</a>
        </p>
      </main>
    )
  }