import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';

const production = process.env.NODE_ENV === 'production';

const cookieOptions = {
    httpOnly: true,
    secure: production,
    sameSite: production ? 'strict' : 'lax',
    path: '/',
};

const publicUser = (user) => ({ _id: user._id, username: user.username, email: user.email, role: user.role });

export async function login(req, res) {
    const { email, password } = req.body || {};
    if (typeof email !== 'string' || typeof password !== 'string' || email.length > 254 || password.length > 200) {
        return res.status(400).json({ message: 'Enter a valid email and password.' });
    }
    const user = await User.findOne({ email: email.trim().toLowerCase() });
    if (!user || !await bcrypt.compare(password, user.password_hash)) {
        return res.status(401).json({ message: 'The email or password is incorrect.' });
    }
    const token = jwt.sign({}, process.env.JWT_SECRET, { subject: user._id.toString(), algorithm: 'HS256', expiresIn: '8h' });
    res.cookie('chapter_session', token, { ...cookieOptions, maxAge: 8 * 60 * 60 * 1000 });
    res.json({ user: publicUser(user) });
}

// Renvoie l'utilisateur connecté, ou { user: null } si personne n'est connecté
// (200 dans les deux cas, pour éviter un 401 dans la console avant le login)
export async function me(req, res) {
    const token = req.cookies?.chapter_session;
    if (!token) return res.json({ user: null });

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const user = await User.findById(decoded.sub);
        res.json({ user: user ? publicUser(user) : null });
    } catch {
        res.json({ user: null });
    }
}

export function logout(req, res) {
    res.clearCookie('chapter_session', cookieOptions);
    res.json({ message: 'Logged out.' });
}
