import { createContext, useContext, useState, useEffect } from 'react';
import { loginUser } from '../services/api';

const AuthContext = createContext();

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Check if user is already logged in on mount
    useEffect(() => {
        const storedUser = localStorage.getItem('taksh_auth_session');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
        setLoading(false);
    }, []);

    const login = async (email, password) => {
        try {
            const data = await loginUser({ email, password });
            if (data.success && data.user) {
                setUser(data.user);
                localStorage.setItem('taksh_auth_session', JSON.stringify(data.user));
                return { success: true, user: data.user };
            }
            return { success: false, error: 'Invalid response from server' };
        } catch (err) {
            return { success: false, error: err.message || 'Invalid email or password' };
        }
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('taksh_auth_session');
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, isLoading: loading }}>
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => useContext(AuthContext);
