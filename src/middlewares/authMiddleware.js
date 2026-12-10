import jwt from 'jsonwebtoken';

export const verifyToken = (req, res, next) => {
    const authorization = req.headers.authorization;

    if (!authorization?.startsWith('Bearer ')) {
        return res.status(401).json({ error: 'Token requerido', });
    }

    const token = authorization.slice('Bearer '.length).trim();
    if (!token || !process.env.JWT_SECRET) {
        return res.status(401).json({ error: 'Token no válido o autenticación no configurada' });
    }

    try {
        req.user = jwt.verify(token, process.env.JWT_SECRET);
        next();
    } catch (error) {
        return res.status(403).json({ error: 'Token inválido', });
    }
};
