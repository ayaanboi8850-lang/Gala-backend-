const express = require('express');
const { OpenAI } = require('openai');
const app = express();
const port = process.env.PORT || 3000;
const openai = new OpenAI({
apiKey: process.env.OPENAI_API_KEY
});
app.use(express.json());
app.post('/api/chat', async (req, res) => {
try {
const { prompt } = req.body;
const response = await openai.chat.completions.create({
model: 'gpt-4o-mini',
messages: [{ role: 'user', content: prompt }]
});
res.json({ reply: response.choices[0].message.content });
} catch (error) {
res.status(500).json({ error: error.message });
}
});
app.listen(port, () => {
console.log(\`Server running on port ${port} \');


});
