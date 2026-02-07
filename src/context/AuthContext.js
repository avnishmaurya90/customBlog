import { createContext, useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "../firebase/firebase";
import { registerUser, loginUser } from "../firebase/authService";
const AuthContext = createContext();
export const AuthProvider = ({ children }) => {
    const [currentUser, setCurrentUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();
    const register = (name, email, password) => registerUser(name, email, password);
    const login = (email, password) => loginUser(email, password);
    const logout = async () => {
        try {
            await signOut(auth);
            navigate('/')
        } catch (error) {
            console.error("Error signing out: ", error);
        }
    };
    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            setCurrentUser(user);
            setLoading(false);
            if (user) {
                navigate("/dashboard");
            }
        });
        return unsubscribe
    }, [])
    const isLoggedIn = !!currentUser;
    return (
        <AuthContext.Provider value={{ currentUser, isLoggedIn, register, login, logout, loading }}>
            {children}
        </AuthContext.Provider>
    )
}
export const useAuth = () => useContext(AuthContext)