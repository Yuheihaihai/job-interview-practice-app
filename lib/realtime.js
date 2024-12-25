// lib/realtime.js

export async function createRealtimeSession() {
    const apiKey = process.env.OPENAI_API_KEY
    if (!apiKey) {
      throw new Error('OPENAI_API_KEY が見つかりません。環境変数または .env.local をご確認ください。')
    }
  
    const res = await fetch('https://api.openai.com/v1/realtime/sessions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'gpt-4o-realtime-preview-2024-12-17',
        modalities: ['audio', 'text'],
        instructions: 'あなたは親切なアシスタントです。', 
        // voice: 'alloy', など、追加オプションは必要に応じて
      }),
    })
  
    if (!res.ok) {
      const errorData = await res.json().catch(() => ({}))
      throw new Error(`Realtime セッション作成に失敗: ${JSON.stringify(errorData)}`)
    }
  
    const data = await res.json()
    return data
  }