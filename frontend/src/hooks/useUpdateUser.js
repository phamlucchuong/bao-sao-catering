import { useState } from 'react';
import userService from '@/services/userService';
import { useToast } from '@/hooks/useToast';

/**
 * Custom hook for updating a user
 * @returns {Object} Update user state and functions
 */
export const useUpdateUser = () => {
    const [isLoading, setIsLoading] = useState(false);
    const { toast } = useToast();

    /**
     * Update user function
     * @param {string} id - User ID
     * @param {Object} userData - User data to update
     * @param {string} userData.full_name - Full name
     * @param {boolean} userData.is_active - Active status
     */
    const updateUser = async (id, userData) => {
        setIsLoading(true);

        try {
            const data = await userService.updateUser(id, userData);

            if (data) {
                toast.success('Cập nhật người dùng thành công');
                return data;
            } else {
                const errorMessage = 'Cập nhật người dùng thất bại';
                toast.error(errorMessage);
                return null;
            }
        } catch (err) {
            console.error('❌ Update user error:', err);
            const errorMessage = err.message || 'Có lỗi xảy ra khi cập nhật người dùng';
            toast.error(errorMessage);
            throw err;
        } finally {
            setIsLoading(false);
        }
    };

    return {
        updateUser,
        isLoading,
    };
};
