// components/AudioPlayer.js
import React, { useRef, useState } from 'react'

export default function AudioPlayer({ src }) {
  const [playbackRate, setPlaybackRate] = useState(1)
  const audioRef = useRef(null)

  const handleRateChange = (e) => {
    const rate = parseFloat(e.target.value)
    setPlaybackRate(rate)
    if (audioRef.current) {
      audioRef.current.playbackRate = rate
    }
  }

  return (
    <div className="mt-4">
      <audio ref={audioRef} controls src={src} className="w-full" />
      <label className="block mt-2">
        Playback Speed:
        <select
          value={playbackRate}
          onChange={handleRateChange}
          className="ml-2 border border-gray-300 p-1 rounded"
        >
          <option value="0.75">0.75x</option>
          <option value="1">1x</option>
          <option value="1.25">1.25x</option>
          <option value="1.5">1.5x</option>
        </select>
      </label>
    </div>
  )
}