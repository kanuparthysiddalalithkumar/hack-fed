import { createContext, useContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { localStorageAPI } from '../services/localStorage';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
        setLoading(false);
    }, []);

    const login = async (email, password) => {
        try {
            const users = await localStorageAPI.users.getAll({ email, password });
            if (users && users.length > 0) {
                const loggedInUser = users[0];
                setUser(loggedInUser);
                localStorage.setItem('user', JSON.stringify(loggedInUser));

                // Redirect based on role
                if (loggedInUser.role === 'admin') navigate('/admin');
                else if (loggedInUser.role === 'donor') navigate('/donor');
                else if (loggedInUser.role === 'recipient') navigate('/recipient');

                return { success: true };
            } else {
                return { success: false, message: 'Invalid credentials' };
            }
        } catch (error) {
            console.error("Login error:", error);
            return { success: false, message: 'Login failed' };
        }
    };

    const register = async (userData) => {
        try {
            // Check if user exists
            const existingUsers = await localStorageAPI.users.getAll({ email: userData.email });
            if (existingUsers && existingUsers.length > 0) {
                return { success: false, message: 'User already exists' };
            }

            const newUser = await localStorageAPI.users.create(userData);
            setUser(newUser);
            localStorage.setItem('user', JSON.stringify(newUser));

            if (newUser.role === 'admin') navigate('/admin');
            else if (newUser.role === 'donor') navigate('/donor');
            else if (newUser.role === 'recipient') navigate('/recipient');

            return { success: true };
        } catch (error) {
            console.error("Registration error:", error);
            return { success: false, message: 'Registration failed' };
        }
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('user');
        navigate('/login');
    };

    return (
        <AuthContext.Provider value={{ user, login, register, logout, loading }}>
            {!loading && children}
        </AuthContext.Provider>
    );
};
