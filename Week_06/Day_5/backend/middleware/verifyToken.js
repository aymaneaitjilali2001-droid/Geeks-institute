import jwt from 'jsonwebtoken';
import User from '../models/User.js';


const verifyToken = async (req, res, next) => {
    // 1. Extraction du token depuis le cookie
    const token = req.cookies?.chapter_session;

    if (!token) {
        return res.status(401).json({ message: 'Non autorisé : Token manquant' });
    }

    try {
        // 2. Vérification du JWT
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // 3. Récupération de l'utilisateur (subject contient user._id)
        const user = await User.findById(decoded.sub).select('_id email role username');

        if (!user) {
            return res.status(401).json({ message: 'Utilisateur introuvable' });
        }
          req.user = user

        next();
    } catch (error) {
        return res.status(401).json({ message: 'Token invalide ou expiré' });
    }
};

export default verifyToken;



