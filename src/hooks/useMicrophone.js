// src/hooks/useMicrophone.js
import { useEffect, useState } from 'react'

export function useMicrophone() {
  const [micAvailable, setMicAvailable] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function checkMicrophone() {
      try {
        await navigator.mediaDevices.getUserMedia({ audio: true })
        setMicAvailable(true)
      } catch (err) {
        setMicAvailable(false)
        setError(err.message)
      }
    }
    checkMicrophone()
  }, [])

  return { micAvailable, error }
}