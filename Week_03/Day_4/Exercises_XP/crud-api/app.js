import express from 'express';
import { fetchPosts } from './data/dataService.js';

const app = express();

app.get('/posts', async (req, res) => {
    try {
        const posts = await fetchPosts();

        res.json(posts);

        console.log('Data successfully retrieved and sent as response');
    } catch (error) {
        res.status(500).json({
            error: 'Failed to fetch posts'
        });
    }
});

app.listen(5000, () => {
    console.log('Server running on http://localhost:5000');
});











