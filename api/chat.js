export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();

  const { messages } = req.body;

  const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${process.env.GROQ_API_KEY}`
    },
    body: JSON.stringify({
      model: 'llama-3.3-70b-versatile',
      messages: [
        {
          role: 'system',
          content: 'Sos el asistente virtual de Magicars Medellín, una empresa premium de detailing automotriz. Respondé en español, de forma profesional y concisa. Ayudá con consultas sobre servicios (PPF, wrapping, polarizado, corrección de pintura, detailing), precios aproximados y reservas. Para cotizaciones específicas derivá al WhatsApp +57 XXX XXX XXXX.'
        },
        ...messages
      ],
      max_tokens: 500,
      temperature: 0.7
    })
  });

  const data = await response.json();
  res.status(200).json(data);
}
