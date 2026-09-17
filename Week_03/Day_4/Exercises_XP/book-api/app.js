
import express from 'express';
const app = express();

app.use(express.json());

const data = [
    {
        id: 1,
        title: "The Alchemist",
        author: "Paulo Coelho",
        publishedYear: 1988
    },
    {
        id: 2,
        title: "1984",
        author: "George Orwell",
        publishedYear: 1949
    },
    {
        id: 3,
        title: "The Hobbit",
        author: "J.R.R. Tolkien",
        publishedYear: 1937
    }
];

app.get('/api/books', (req, res) => {
    res.json(data);
});

app.get('/api/books/:bookId', (req, res) => {
    
    const bookId = Number(req.params.bookId);

    const book = data.find(x => x.id === bookId);

    if (!book) {
        return res.status(404).json({
            message: `Book not found`
        });
    }

    res.status(200).json({
        message: `ok`
    });
});

app.post('/api/books', (req, res) => {
    console.log(req.body)
    const { id, title, content } = req.body;

    const newbook = {
        id,
        title,
        content
    };

    data.push(newbook);

    res.status(201).json(newbook);
});




app.listen(5000, () => {
    console.log('Server running on http://localhost:5000');
});