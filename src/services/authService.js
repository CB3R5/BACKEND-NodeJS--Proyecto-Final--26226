import { randomBytes, scrypt as scryptCallback, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';
import { createUser, getUserByEmail } from '../models/userModel.js';

const scrypt = promisify(scryptCallback);

export const findUserByEmail = (email) => getUserByEmail(email);

export const registerUser = async ({ name, email, password }) => {
    const normalizedEmail = email.trim().toLowerCase();
    if (await getUserByEmail(normalizedEmail)) return null;

    const salt = randomBytes(16).toString('hex');
    const passwordHash = await scrypt(password, salt, 64);
    return createUser(normalizedEmail, {
        name: name.trim(),
        email: normalizedEmail,
        passwordSalt: salt,
        passwordHash: passwordHash.toString('hex'),
        createdAt: new Date().toISOString(),
    });
};

export const verifyPassword = async (password, user) => {
    const storedHash = Buffer.from(user.passwordHash, 'hex');
    const passwordHash = await scrypt(password, user.passwordSalt, storedHash.length);
    return storedHash.length === passwordHash.length && timingSafeEqual(storedHash, passwordHash);
};
