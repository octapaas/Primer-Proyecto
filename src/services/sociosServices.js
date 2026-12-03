import { collection, getDocs } from "firebase/firestore";
import { db } from "../firestore/config";

const sociosDB = collection(db, "socios");

export const readSocios = async () => {
    const snapshot = await getDocs(sociosDB);
    return snapshot.docs.map((documento) => ({
        id: documento.id,
        ...documento.data()
    }));
};
