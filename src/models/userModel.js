import { collection, doc, getDoc, setDoc } from 'firebase/firestore';
import { db } from '../config/firebase.js';

const usersCollection = collection(db, 'users');

export const getUserByEmail = async (email) => {
    const snapshot = await getDoc(doc(usersCollection, email));
    return snapshot.exists() ? { ...snapshot.data(), id: snapshot.id } : null;
};

export const createUser = async (email, data) => {
    await setDoc(doc(usersCollection, email), data);
    return { id: email, email: data.email, name: data.name, createdAt: data.createdAt };
};
