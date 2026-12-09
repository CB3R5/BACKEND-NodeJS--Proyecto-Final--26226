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

