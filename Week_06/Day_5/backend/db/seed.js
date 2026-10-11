
import mongoose from 'mongoose';
import bcrypt from 'bcrypt';
import dotenv from 'dotenv';

import UserModel from '../models/User.js';
import ArticleModel from '../models/articles.js';


dotenv.config();

const seed = async () => {
  try {
    // 1. Connexion à MongoDB
   await mongoose.connect(process.env.MONGO_URI, { dbName: 'chapitre' });

    console.log('MongoDB connected');

    // 2. Créer ou récupérer les utilisateurs
    const adminPassword = await bcrypt.hash('Admin123!', 10);
    const userPassword = await bcrypt.hash('User12345!', 10);

    const admin = await UserModel.findOneAndUpdate(
      { email: 'admin@example.com' },
      {
        $setOnInsert: {
          username: 'Admin',
          email: 'admin@example.com',
          password_hash: adminPassword,
          role: 'admin',
        },
      },
      { upsert: true, new: true, runValidators: true }
    );

    await UserModel.findOneAndUpdate(
      { email: 'user@example.com' },
      {
        $setOnInsert: {
          username: 'Test User',
          email: 'user@example.com',
          password_hash: userPassword,
          role: 'User',
        },
      },
      { upsert: true, new: true, runValidators: true }
    );

    // Autrice des articles du journal (author doit être l'_id d'un utilisateur)
    const olivia = await UserModel.findOneAndUpdate(
      { email: 'olivia@example.com' },
      {
        $setOnInsert: {
          username: 'Olivia Bennett',
          email: 'olivia@example.com',
          password_hash: await bcrypt.hash('Olivia123!', 10),
          role: 'admin',
        },
      },
      { upsert: true, new: true, runValidators: true }
    );

    console.log('Users ready');

    // 3. Préparer les articles
    const articles = [
      {
        title: 'Les tendances du design web en 2026',
        excerpt: 'Découvrez les tendances qui transforment les sites web.',
        content:
          'Le design web évolue constamment. Les interfaces accessibles, les animations légères et les expériences adaptées aux mobiles occupent une place importante.',
        imageUrl: 'https://placehold.co/800x600?text=Web+Design',
        category: 'Design',
        author: admin._id,
      },
      {
        title: 'Découvrir le développement avec JavaScript',
        excerpt: 'Les bases pour commencer à développer des applications web.',
        content:
          'JavaScript permet de rendre les pages web interactives. Avec Node.js et Express, il permet également de créer des API côté serveur.',
        imageUrl: 'https://placehold.co/800x600?text=JavaScript',
        category: 'Development',
        author: admin._id,
      },
      {
        title: 'Comment organiser un voyage',
        excerpt: 'Quelques conseils pour préparer un voyage sereinement.',
        content:
          'Pour bien préparer un voyage, définissez votre budget, choisissez votre destination et préparez un itinéraire adapté à vos envies.',
        imageUrl: 'https://placehold.co/800x600?text=Travel',
        category: 'Travel',
        author: admin._id,
      },

      // Articles du journal (auteur : Olivia Bennett)
      // description -> excerpt, date -> createdAt
      {
        title: 'Learning by building, one chapter at a time',
        excerpt: 'A simple guide to exploring this classroom journal, from signing in as a reader to publishing your first article as an admin.',
        content: 'A simple guide to exploring this classroom journal, from signing in as a reader to publishing your first article as an admin.',
        category: 'Development',
        author: olivia._id,
        createdAt: new Date('2026-10-09'),
        imageUrl: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80',
      },
      {
        title: 'Making room for a different perspective',
        excerpt: 'Good design starts with a little curiosity. A field guide to noticing more, questioning the obvious, and finding ideas in unexpected places.',
        content: 'Good design starts with a little curiosity. A field guide to noticing more, questioning the obvious, and finding ideas in unexpected places.',
        category: 'Design',
        author: olivia._id,
        createdAt: new Date('2026-10-08'),
        imageUrl: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80',
      },
      {
        title: 'The quiet art of slowing down',
        excerpt: 'What a few days in Kyoto taught us about attention, everyday rituals, and designing a more intentional life.',
        content: 'What a few days in Kyoto taught us about attention, everyday rituals, and designing a more intentional life.',
        category: 'Travel',
        author: olivia._id,
        createdAt: new Date('2026-10-07'),
        imageUrl: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=800&q=80',
      },
      {
        title: 'A bookshelf for curious minds',
        excerpt: 'Beyond the bestseller list: building a reading habit that connects ideas across design, business, and everyday life.',
        content: 'Beyond the bestseller list: building a reading habit that connects ideas across design, business, and everyday life.',
        category: 'Culture',
        author: olivia._id,
        createdAt: new Date('2026-10-06'),
        imageUrl: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=800&q=80',
      },
      {
        title: 'Build less. Make it matter more.',
        excerpt: 'A practical approach to product decisions: focus on a real problem, make the smallest useful version, and listen carefully.',
        content: 'A practical approach to product decisions: focus on a real problem, make the smallest useful version, and listen carefully.',
        category: 'Product',
        author: olivia._id,
        createdAt: new Date('2026-10-05'),
        imageUrl: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80',
      },
      {
        title: 'A friendlier way to fetch data in React',
        excerpt: 'Loading, caching, and refreshing explained through one small library your components can share: the same source of data.',
        content: 'Loading, caching, and refreshing explained through one small library your components can share: the same source of data.',
        category: 'Development',
        author: olivia._id,
        createdAt: new Date('2026-10-04'),
        imageUrl: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80',
      },
      {
        title: 'Spaces that bring us together',
        excerpt: 'From shared tables to sunlit corners, exploring the details that make a workspace feel a little more human.',
        content: 'From shared tables to sunlit corners, exploring the details that make a workspace feel a little more human.',
        category: 'Design',
        author: olivia._id,
        createdAt: new Date('2026-10-03'),
        imageUrl: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=800&q=80',
      },
    ];

    // 4. Éviter de créer les mêmes articles plusieurs fois
    for (const articleData of articles) {
      // Si une date est fournie, on la garde (sinon Mongoose met la date du jour)
      const hasDate = Boolean(articleData.createdAt);
      const data = hasDate
        ? { ...articleData, updatedAt: articleData.createdAt }
        : articleData;

      await ArticleModel.findOneAndUpdate(
        { title: articleData.title },
        { $setOnInsert: data },
        { upsert: true, new: true, runValidators: true, timestamps: !hasDate }
      );
    }

    console.log('Articles ready');
    console.log('Seeding completed successfully');
  } catch (error) {
    console.error('Seed error:', error.message);
  } finally {
    await mongoose.disconnect();
  }
};

seed();
