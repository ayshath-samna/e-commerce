import { createContext, useContext, useState, useEffect } from 'react';
import { usersAPI } from '../services/api';

const AuthContext = createContext();

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Check if user is logged in
        const savedUser = localStorage.getItem('user');
        if (savedUser) {
            setUser(JSON.parse(savedUser));
        }
        setLoading(false);
    }, []);

    const login = async (email, password) => {
        try {
            const response = await usersAPI.getByEmail(email);
            const users = response.data;

            if (users.length > 0) {
                const foundUser = users[0];
                if (foundUser.password === password) {
                    // Remove password from state for security
                    const { password, ...userWithoutPassword } = foundUser;
                    setUser(userWithoutPassword);
                    localStorage.setItem('user', JSON.stringify(userWithoutPassword));
                    return { success: true };
                }
            }
            return { success: false, error: 'Invalid email or password' };
        } catch (error) {
            console.error('Login error:', error);
            return { success: false, error: 'An error occurred during login' };
        }
    };

    const register = async (name, email, password) => {
        try {
            // Check if user already exists
            const checkResponse = await usersAPI.getByEmail(email);
            if (checkResponse.data.length > 0) {
                return { success: false, error: 'User with this email already exists' };
            }

            const newUser = { name, email, password };
            const response = await usersAPI.create(newUser);

            const { password: _, ...userWithoutPassword } = response.data;
            setUser(userWithoutPassword);
            localStorage.setItem('user', JSON.stringify(userWithoutPassword));
            return { success: true };
        } catch (error) {
            console.error('Registration error:', error);
            return { success: false, error: 'Failed to create account' };
        }
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('user');
    };

    const value = {
        user,
        loading,
        login,
        register,
        logout
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
