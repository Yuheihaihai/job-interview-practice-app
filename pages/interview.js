// pages/interview.js
import React, { useState } from 'react'
import { useMicrophone } from '../src/hooks/useMicrophone'  // マイクの利用状況をチェックするカスタムフック（例）
import AudioPlayer from '../components/AudioPlayer'         // 音声再生用コンポーネント（例）

export default function InterviewPage() {
  const [audioUrl, setAudioUrl] = useState(null)
  const [loading, setLoading] = useState(false)
  const { micAvailable, error: micError } = useMicrophone()

  async function handleStartInterview() {
    setLoading(true)
    try {
      // 1. サーバーのエフェメラルキー作成APIを呼び出す
      const ephemeralRes = await fetch('/api/create-ephemeral')
      const ephemeralData = await ephemeralRes.json()
      const ephemeralKey = ephemeralData?.client_secret?.value

      if (!ephemeralKey) {
        console.error('エフェメラルキーが取得できませんでした。')
        return
      }

      // 2. RTCPeerConnection 作成
      const pc = new RTCPeerConnection()

      // リモートからの音声を自動再生するためのaudio要素
      const remoteAudio = document.createElement('audio')
      remoteAudio.autoplay = true
      pc.ontrack = (event) => {
        remoteAudio.srcObject = event.streams[0]
      }

      // ローカルマイクを取得して接続
      const localStream = await navigator.mediaDevices.getUserMedia({ audio: true })
      localStream.getTracks().forEach((track) => {
        pc.addTrack(track, localStream)
      })

      // データチャネル（oai-eventsなど）作成
      const dataChannel = pc.createDataChannel('oai-events')
      dataChannel.onmessage = (event) => {
        console.log('サーバー(モデル)側からのRealtimeイベント:', event.data)
      }

      // 3. SDPを作成してOpenAIに送る
      const offer = await pc.createOffer()
      await pc.setLocalDescription(offer)

      const baseUrl = 'https://api.openai.com/v1/realtime'
      const model = 'gpt-4o-realtime-preview-2024-12-17'
      const sdpResp = await fetch(`${baseUrl}?model=${model}`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${ephemeralKey}`,
          'Content-Type': 'application/sdp',
        },
        body: offer.sdp,
      })

      // 4. OpenAIからのanswerをリモートSDPとしてセット
      const answerSDP = await sdpResp.text()
      const answer = { type: 'answer', sdp: answerSDP }
      await pc.setRemoteDescription(answer)

      console.log('WebRTC接続が完了しました。')
      
      // （例）「ダミー音声ファイルを表示している」部分：
      const mockUrl = '/fake-audio-file.mp3'
      setAudioUrl(mockUrl)

    } catch (err) {
      console.error('リアルタイム面接の開始中にエラー:', err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen p-4 flex flex-col items-center justify-center">
      <h1 className="text-3xl mb-4">リアルタイム面接練習</h1>
      <p className="mb-4">
        「面接開始」ボタンを押すと、OpenAIとのリアルタイムセッションを開始します。
      </p>

      {/* マイク状態を表示 */}
      <div className="mb-4">
        <strong>マイクの状態: </strong>
        {micAvailable ? 'OK' : micError ? `エラー: ${micError}` : '確認中...'}
      </div>

      <button
        onClick={handleStartInterview}
        disabled={loading}
        className="bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 mb-4"
      >
        {loading ? '読み込み中...' : '面接開始'}
      </button>

      {/* オーディオURLがあればプレイヤー表示 (実際はWebRTC音声になる想定) */}
      {audioUrl && (
        <div className="w-full max-w-md">
          <AudioPlayer src={audioUrl} />
        </div>
      )}

      <p className="mt-4 text-sm max-w-md text-center" role="note" aria-live="polite">
        質問が流れたら、マイクで回答してください...
      </p>
    </main>
  )
}