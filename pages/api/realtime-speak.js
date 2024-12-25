// pages/api/realtime-speak.js
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, error: 'Method not allowed' });
  }

  const { sessionId, ephemeralKey } = req.body || {};
  if (!sessionId || !ephemeralKey) {
    return res
      .status(400)
      .json({ success: false, error: 'Missing sessionId or ephemeralKey' });
  }

  // The event we want to send to the Realtime API:
  const eventPayload = {
    type: 'response.create',
    response: {
      // Model will produce both text and audio
      modalities: ['audio', 'text'],
      instructions: 'Please greet the user briefly with your voice.',
      voice: 'alloy',
      output_audio_format: 'pcm16',
      max_output_tokens: 200,
    },
  };

  try {
    const apiUrl = `https://api.openai.com/v1/realtime/sessions/${sessionId}/events`;
    const resp = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${ephemeralKey}`, // ephemeral key from the session
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(eventPayload),
    });

    if (!resp.ok) {
      const errText = await resp.text();
      console.error('Realtime speak call failed:', errText);
      return res.status(500).json({
        success: false,
        error: `Realtime error: ${errText}`,
      });
    }

    // Real audio/text is streamed in realtime, not returned by this endpoint:
    return res.json({
      success: true,
      note: 'Sent a response.create event. Audio streams via Realtime API.',
    });
  } catch (err) {
    console.error('Error in realtime-speak route:', err);
    return res.status(500).json({ success: false, error: err.message });
  }
}