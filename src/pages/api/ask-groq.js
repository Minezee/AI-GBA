export default async function handler(req, res) {
    if (req.method !== 'POST') return res.status(405).end('Method Not Allowed');

    const { userInput } = req.body;
    if (!userInput) return res.status(400).json({ error: 'No input provided' });

    try {
        const groqRes = await fetch('https://api.groq.com/openai/v1/chat/completions', {
            method: 'POST',
            headers: {
                Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                model: process.env.GROQ_MODEL || 'llama3-70b-8192',
                messages: [
                    {
                        role: 'system',
                        content: `Kamu adalah asisten kehidupan yang menjawab dalam bahasa Indonesia.
Kamu akan menerima input berupa masalah hidup pengguna.
Berikan jawaban dalam format **markdown terstruktur** seperti ini:

**Masalah:**
[Tuliskan ringkasan masalahnya dalam 2-3 kalimat.]

**Solusi:**
1. Langkah pertama
2. Langkah kedua
3. Langkah ketiga

**Tools:**
• Nama tool 1
• Nama tool 2
• Nama tool 3

Jangan beri pembuka atau penutup tambahan. Jawab hanya sesuai struktur di atas.`,

                    },
                    {
                        role: 'user',
                        content: userInput,
                    },
                ],
                temperature: 0.7,
            }),
        });

        const json = await groqRes.json();
        console.log('API response:', json);
        const reply = json.choices?.[0]?.message?.content;
        res.status(200).json({ reply });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to contact Groq API' });
    }
}
