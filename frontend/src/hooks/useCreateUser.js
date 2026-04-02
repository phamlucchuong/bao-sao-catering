import { useState } from 'react';
import userService from '@/services/userService';
import { useToast } from '@/hooks/useToast';

/**
 * Custom hook for creating a new user
 * @returns {Object} Create user state and functions
 */
export const useCreateUser = () => {
    const [isLoading, setIsLoading] = useState(false);
    const { toast } = useToast();

    /**
     * Create user function
     * @param {Object} userData - User data
     * @param {string} userData.email - User email
     * @param {string} userData.username - Username
     * @param {string} userData.password - Password
     * @param {string} userData.fullname - Full name
     */
    const createUser = async (userData) => {
        setIsLoading(true);

        try {
            const data = await userService.createUser(userData);

            if (data) {
                toast.success('Thêm người dùng thành công');
                return data;
            } else {
                const errorMessage = 'Thêm người dùng thất bại';
                toast.error(errorMessage);
                return null;
            }
        } catch (err) {
            console.error('❌ Create user error:', err);
            const errorMessage = err.message || 'Có lỗi xảy ra khi thêm người dùng';
            toast.error(errorMessage);
            throw err;
        } finally {
            setIsLoading(false);
        }
    };

    return {
        createUser,
        isLoading,
    };
};
