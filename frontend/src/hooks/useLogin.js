import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import authService from '@/services/authService';
import { useToast } from '@/hooks/useToast';

/**
 * Custom hook for login functionality
 * @returns {Object} Login state and functions
 */
export const useLogin = () => {
    const [isLoading, setIsLoading] = useState(false);
    // const [error, setError] = useState(null);
    const navigate = useNavigate();
    const { toast } = useToast();

    /**
     * Login function
     * @param {string} username - Username
     * @param {string} password - Password
     */
    const login = async (username, password) => {
        setIsLoading(true);

        try {
            const data = await authService.login(username, password);
            if (data) {
                toast.success('Đăng nhập thành công');
                navigate('/');
            } else {
                toast.error('Đăng nhập thất bại');
            }

            return data;
        } catch (err) {
            const errorMessage = err.message || 'Đăng nhập thất bại';
            toast.error(errorMessage);
            throw err;
        } finally {
            setIsLoading(false);
        }
    };

    return {
        login,
        isLoading,
        // error,
        // setError, // Allow manual error clearing
    };
};
