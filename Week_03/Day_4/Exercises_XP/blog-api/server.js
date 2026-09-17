
import express from 'express';
const app = express();

app.use(express.json());

const data = [
    {
        id: 1,
        title: "Introduction à JavaScript",
        content: "JavaScript est un langage de programmation utilisé pour rendre les pages web interactives."
    },
    {
        id: 2,
        title: "Découvrir Node.js",
        content: "Node.js permet d'exécuter JavaScript côté serveur."
    },
    {
        id: 3,
        title: "Comprendre les API",
        content: "Une API permet à différentes applications de communiquer entre elles."
    }
];

// GET : récupérer tous les posts
app.get('/posts', (req, res) => {
    res.json(data);
});

// GET : récupérer un post par son id
app.get('/posts/:id', (req, res) => {
    const id = Number(req.params.id);

    const post = data.find(x => x.id === id);

    if (!post) {
        return res.status(404).json({
            message: `Post ${id} not found`
        });
    }

    res.json(post);
});

// POST : créer un nouveau post
app.post('/posts', (req, res) => {
    console.log(req.body)
    const { id, title, content } = req.body;

    const newPost = {
        id,
        title,
        content
    };

    data.push(newPost);

    res.status(201).json(newPost);
});

// PUT : modifier un post
app.put('/posts/:id', (req, res) => {
    const id = Number(req.params.id);
    const { title, content } = req.body;

    const post = data.find(x => x.id === id);

    if (!post) {
        return res.status(404).json({
            message: `Post ${id} not found`
        });
    }

    post.title = title;
    post.content = content;

    res.json(post);
});

// DELETE : supprimer un post
app.delete('/posts/:id', (req, res) => {
    const id = Number(req.params.id);

    const index = data.findIndex(x => x.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: `Post ${id} not found`
        });
    }

    const deletedPost = data.splice(index, 1);

    res.json(deletedPost[0]);
});

// Démarrer le serveur
app.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});

