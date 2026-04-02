import { useState } from 'react';
import userService from '@/services/userService';
import { useToast } from '@/hooks/useToast';

/**
 * Custom hook for deleting a user
 * @returns {Object} Delete user state and functions
 */
export const useDeleteUser = () => {
    const [isLoading, setIsLoading] = useState(false);
    const { toast } = useToast();

    /**
     * Delete user function
     * @param {string} id - User ID
     */
    const deleteUser = async (id) => {
        setIsLoading(true);

        try {
            const data = await userService.deleteUser(id);

            if (data) {
                toast.success('Xóa người dùng thành công');
                return data;
            } else {
                const errorMessage = 'Xóa người dùng thất bại';
                toast.error(errorMessage);
                return null;
            }
        } catch (err) {
            console.error('❌ Delete user error:', err);
            const errorMessage = err.message || 'Có lỗi xảy ra khi xóa người dùng';
            toast.error(errorMessage);
            throw err;
        } finally {
            setIsLoading(false);
        }
    };

    return {
        deleteUser,
        isLoading,
    };
};
