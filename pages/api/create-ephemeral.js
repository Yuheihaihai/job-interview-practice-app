//pages/api/create-ephemeral.js
export default async function handler(req, res) {
    try {
      // サーバーが保持している標準のOpenAI APIキー
      const openaiKey = process.env.OPENAI_API_KEY;
      if (!openaiKey) {
        return res.status(500).json({
          error: 'OpenAIの標準APIキーが環境変数に見つかりません。',
        });
      }
  
      // OpenAIに対して、リアルタイム用のセッション作成をリクエスト
      const response = await fetch('https://api.openai.com/v1/realtime/sessions', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${openaiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'gpt-4o-realtime-preview-2024-12-17',
          modalities: ['audio', 'text'], // 音声＆テキスト
          instructions: 'あなたはWebRTCベースの親切なアシスタントです！',
        }),
      });
  
      if (!response.ok) {
        const errText = await response.text();
        console.error('エフェメラルキーの作成に失敗:', errText);
        return res.status(500).json({ error: errText });
      }
  
      const data = await response.json();
      // data.client_secret.value にエフェメラルキーが含まれる
      return res.json(data);
    } catch (err) {
      console.error('エフェメラルキー作成APIでエラー:', err);
      return res.status(500).json({ error: err.message });
    }
  }