import express from 'express';

const app = express();
const PORT = 3000;

app.use(express.json());


const emojis = [
  { emoji: "😀", name: "grinning face" },
  { emoji: "😂", name: "face with tears of joy" },
  { emoji: "😍", name: "heart eyes" },
  { emoji: "😎", name: "cool face" },
  { emoji: "🥳", name: "partying face" },
  { emoji: "😢", name: "crying face" },
  { emoji: "😡", name: "angry face" },
  { emoji: "🤔", name: "thinking face" }
];

let score = 0;

// Générer une question
app.get("/api/game", (req, res) => {

  const randomIndex = Math.floor(Math.random() * emojis.length);
  const correctEmoji = emojis[randomIndex];

  const distractors = emojis
    .filter(item => item.name !== correctEmoji.name)
    .sort(() => Math.random() - 0.5)
    .slice(0, 3);

  const options = [
    correctEmoji.name,
    ...distractors.map(item => item.name)
  ];

  options.sort(() => Math.random() - 0.5);

  res.json({
    emoji: correctEmoji.emoji,
    options: options
  });
});

// Vérifier la réponse
app.post("/api/game", (req, res) => {

  const { emoji, guess } = req.body;

  const correctEmoji = emojis.find(item => item.emoji === emoji);

  if (!correctEmoji) {
    return res.status(400).json({
      message: "Emoji invalide"
    });
  }

  const isCorrect = guess === correctEmoji.name;

  if (isCorrect) {
    score++;
  }

  res.json({
    correct: isCorrect,
    correctAnswer: correctEmoji.name,
    score: score
  });
});

// Score
app.get("/api/score", (req, res) => {
  res.json({
    score: score
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});