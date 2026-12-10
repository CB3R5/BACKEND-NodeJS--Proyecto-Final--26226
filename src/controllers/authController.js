import jwt from 'jsonwebtoken';
import { findUserByEmail, registerUser, verifyPassword } from '../services/authService.js';

const createToken = (user) => jwt.sign(
    { sub: user.id, email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: '1h' },
);

export const register = async (req, res) => {
    const { name, email, password } = req.body ?? {};
    if (typeof name !== 'string' || !name.trim() || typeof email !== 'string' ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
        typeof password !== 'string' || password.length < 8) {
        return res.status(400).json({ error: 'Ingresá nombre, email válido y una contraseña de al menos 8 caracteres' });
    }
    if (!process.env.JWT_SECRET) return res.status(500).json({ error: 'Autenticación no configurada' });

    try {
        const user = await registerUser({ name, email, password });
        if (!user) return res.status(409).json({ error: 'Ya existe una cuenta con ese email' });
        return res.status(201).json({ user, token_type: 'Bearer', token: createToken(user) });
    } catch (error) {
        return res.status(500).json({ error: 'Error al registrar el usuario' });
    }
};

export const login = async (req, res) => {
    const { email, password } = req.body ?? {};
    if (typeof email !== 'string' || !email.trim() || typeof password !== 'string' || !password) {
        return res.status(400).json({ error: 'Email y contraseña son requeridos' });
    }
    if (!process.env.JWT_SECRET) return res.status(500).json({ error: 'Autenticación no configurada' });

    try {
        const user = await findUserByEmail(email.trim().toLowerCase());
        if (!user || !(await verifyPassword(password, user))) {
            return res.status(401).json({ error: 'Email o contraseña incorrectos' });
        }
        return res.json({ user: { id: user.id, name: user.name, email: user.email }, token_type: 'Bearer', token: createToken(user) });
    } catch (error) {
        return res.status(500).json({ error: 'Error al iniciar sesión' });
    }
};
