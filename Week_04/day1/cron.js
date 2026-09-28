import cron from 'node-cron';
import { updateOverdueBorrowings } from './controllers/borrowings.controllers.js';

cron.schedule('0 * * * *', async () => {
    console.log('⏰ Vérification automatique des emprunts...');

    await updateOverdueBorrowings();
});

console.log('✅ Cron des emprunts activé');
