import { createContext, useContext, useState, useEffect } from "react"
import { onAuthStateChanged, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut } from "firebase/auth"
import { doc, getDoc, setDoc } from "firebase/firestore";
import { db, auth } from "../firestore/config";

export const AuthContext = createContext();

export const useAuth = () => {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error(
            "useAuth debe utilizarse dentro de AuthProvider"
        );
    }

    return context;
};

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    const login = (email, password) => {
        return signInWithEmailAndPassword(
            auth,
            email,
            password
        );
    };

    const signup = async (email, password) => {
        const credenciales = await createUserWithEmailAndPassword(
            auth,
            email,
            password
        );
        await setDoc(doc(db, "usuariosRoles", credenciales.user.uid), {
            email: email,
            rol: "user"
        });

        return credenciales;

    };

    const logout = () => {
        return signOut(auth);
    };

    useEffect(() => {

        const unsubscribe = onAuthStateChanged(
            auth,
            async (currentUser) => {

                try {
                    if (currentUser) {

                        const userRef = doc(
                            db,
                            "usuariosRoles",
                            currentUser.uid
                        );

                        const userSnap = await getDoc(userRef);

                        const rol = userSnap.exists()
                            ? userSnap.data().rol
                            : "user";

                        setUser({
                            ...currentUser,
                            rol
                        });

                    } else {
                        setUser(null);
                    }

                } catch (error) {
                    console.error(
                        "Error al obtener el usuario:",
                        error
                    );
                    setUser(null);

                } finally {
                    setLoading(false);
                }
            }
        );

        return () => unsubscribe();

    }, []);

    const value = {
        user,
        loading,
        login,
        signup,
        logout,
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}