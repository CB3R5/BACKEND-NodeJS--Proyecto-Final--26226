import { collection, getDocs, doc, getDoc, addDoc, deleteDoc } from "firebase/firestore";
import { db } from "../config/firebase.js";

const jerseyCollection = collection(db, "jerseys");

export const getAllJerseys = async () => {
  const snapshot = await getDocs(jerseyCollection);

  return snapshot.docs.map((item) => ({
    ...item.data(),
    id: item.id,
  }));
};

export const getJerseyById = async (id) => {
    const reference = doc(db, "jerseys", id);
    const snapshot = await getDoc(reference);

    if (!snapshot.exists()) {
        return null;
    }

    return {
        ...snapshot.data(),
        id: snapshot.id,
    };
};

export const createJersey = async (data) => {  
    const referencre = await addDoc(jerseyCollection, data);

    return {
        ...data,
        id: referencre.id,
    };
};

export const deleteJersey = async (id) => {
    const reference = doc(db, "jerseys", id);
    
    const snapshot = await getDoc(reference);

    if (!snapshot.exists()) {
        return null;
    }

    await deleteDoc(reference);

    return {
        ...snapshot.data(),
        id: snapshot.id,
    };
};