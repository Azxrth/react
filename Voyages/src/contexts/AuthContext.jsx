import { createContext, useContext, useState } from "react"

// Utilisateurs fictifs pour la simulation
const MOCK_USERS = [
    {
        id: 1,
        username: "jean_dupont",
        password: "Admin123!",
        firstName: "Jean",
        lastName: "Dupont",
        email: "jean@exemple.com",
        gender: "Homme",
        avatar: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=200&q=80",
    },
    {
        id: 2,
        username: "marie_martin",
        password: "Secure1@",
        firstName: "Marie",
        lastName: "Martin",
        email: "marie@exemple.com",
        gender: "Femme",
        avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80",
    },
]

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
    const [user, setUser] = useState(() => {
        try {
            const stored = localStorage.getItem("auth_user")
            return stored ? JSON.parse(stored) : null
        } catch {
            return null
        }
    })

    // Lance une Error si les identifiants sont invalides
    const login = (username, password) => {
        const found = MOCK_USERS.find((u) => u.username === username)
        if (!found) throw new Error("Nom d'utilisateur introuvable.")
        if (found.password !== password) throw new Error("Mot de passe incorrect.")

        // On ne stocke jamais le mot de passe
        const { password: _pw, ...safeUser } = found
        setUser(safeUser)
        localStorage.setItem("auth_user", JSON.stringify(safeUser))
    }

    const logout = () => {
        setUser(null)
        localStorage.removeItem("auth_user")
    }

    return (
        <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user }}>
            {children}
        </AuthContext.Provider>
    )
}

export const useAuth = () => useContext(AuthContext)
