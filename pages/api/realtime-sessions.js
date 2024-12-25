// pages/api/realtime-sessions.js
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, error: 'Method not allowed' });
  }

  try {
    // Create a Realtime session on OpenAI using your standard API key
    const apiUrl = 'https://api.openai.com/v1/realtime/sessions';

    // Example body; adjust as you like
    // Add any instructions, voice, etc.
    const body = {
      model: 'gpt-4o-realtime-preview-2024-12-17',
      modalities: ['audio', 'text'],
      instructions: 'You are a friendly assistant.',
    };

    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error('Failed creating Realtime session:', errText);
      return res.status(500).json({
        success: false,
        error: `Session creation failed: ${errText}`,
      });
    }

    const data = await response.json();
    // data should contain { id, client_secret, etc. }
    return res.json({ success: true, sessData: data });
  } catch (err) {
    console.error('Error creating Realtime session:', err);
    return res.status(500).json({ success: false, error: err.message });
  }
}