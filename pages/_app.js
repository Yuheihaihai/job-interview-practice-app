// pages/_app.js
import { SessionProvider } from 'next-auth/react'
import '../styles/globals.css'

function MyApp({ Component, pageProps: { session, ...rest } }) {
  return (
    <SessionProvider session={session}>
      <Component {...rest} />
    </SessionProvider>
  )
}

export default MyApp