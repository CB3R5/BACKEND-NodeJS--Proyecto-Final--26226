import { collection, getDocs, doc, getDoc } from "firebase/firestore";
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