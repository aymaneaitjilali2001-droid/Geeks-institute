const verifyToken = (req, res, next) => {
    // i want to get the token from the authorization header from the bearer token
   
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
        return res.status(401).json({ message: 'Sir bhalk ma3andak ta token' });
    }
    try {
        const decoded = jwt.verify(token, jwtSecret);
    } catch (error) {
        return res.status(401).json({ message: 'Hd token machi dyali machi ana li3tolk ' });
    }
    req.user = decoded;
    next();
};

export default verifyToken;