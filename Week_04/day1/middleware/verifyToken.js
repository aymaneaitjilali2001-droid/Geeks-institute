import jwt from 'jsonwebtoken';
import User from '../models/User.js';

const verifyToken = async (req, res, next) => {
    const authHeader = req.headers.authorization;

    // Vérifier si le token existe
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({
            message: 'Token manquant'
        });
    }

    const token = authHeader.split(' ')[1];

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const user = await User.findById(decoded.userId).select('_id email role');

        if (!user) {
            return res.status(401).json({ message: 'User no longer exists' });
        }

        // Use the current database role, not a potentially stale JWT role.
        req.user = {
            userId: user._id.toString(),
            email: user.email,
            role: user.role
        };

        next();

    } catch (error) {
        return res.status(401).json({
            message: 'Token invalide ou expiré'
        });
    }
};

export default verifyToken;
