import { collection, addDoc, getDocs, deleteDoc, doc, query, where } from "firebase/firestore";
import { db } from "../firestore/config";

const cuponesDB = collection(db, "cupones");

export const readCupones = async () => {
    const snapshot = await getDocs(cuponesDB);
    return snapshot.docs.map((documento) => ({
        id: documento.id,
        ...documento.data()
    }));
};

export const crearCupon = async (codigo, porcentaje) => {
    const codigoLimpio = codigo.trim().toUpperCase();

    if (!codigoLimpio) {
        throw new Error("El código del cupón es obligatorio.");
    }

    const consulta = query(cuponesDB, where("codigo", "==", codigoLimpio));
    const existentes = await getDocs(consulta);

    if (!existentes.empty) {
        return null; // Ya existe
    }

    const nuevoCupon = {
        codigo: codigoLimpio,
        porcentaje: Number(porcentaje),
        activo: true
    };

    const docRef = await addDoc(cuponesDB, nuevoCupon);
    return { id: docRef.id, ...nuevoCupon };
};

export const eliminarCupon = async (id) => {
    const docRef = doc(db, "cupones", id);
    await deleteDoc(docRef);
};

export const validarCupon = async (codigo) => {
    const codigoLimpio = codigo.trim().toUpperCase();
    if (!codigoLimpio) return null;

    const consulta = query(cuponesDB, where("codigo", "==", codigoLimpio));
    const snapshot = await getDocs(consulta);

    if (!snapshot.empty) {
        const datos = snapshot.docs[0].data();
        if (datos.activo) {
            return { id: snapshot.docs[0].id, ...datos };
        }
    }

    return null;
};
