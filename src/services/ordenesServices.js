import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../firestore/config";

const ordenesDB = collection(db, "ordenes");

export const crearOrden = async (orden) => {
    const docRef = await addDoc(ordenesDB, {
        ...orden,
        fecha: serverTimestamp()
    });
    return docRef.id;
};
