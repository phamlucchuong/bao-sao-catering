import { useState } from 'react';
import kitchenService from '@/services/kitchenService';
import { useToast } from '@/hooks/useToast';

/**
 * Custom hook for adding a new kitchen
 * @returns {Object} Add kitchen state and functions
 */
export const useAddKitchen = () => {
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);
    const { toast } = useToast();

    /**
     * Add a new kitchen
     * @param {Object} kitchenData - Kitchen data
     * @param {string} kitchenData.name - Kitchen name (required)
     * @param {string} kitchenData.code - Kitchen code (required)
     * @param {string} kitchenData.description - Kitchen description
     * @param {string} kitchenData.address - Kitchen address
     * @returns {Promise} Created kitchen data
     */
    const addKitchen = async (kitchenData) => {
        setIsLoading(true);
        // setError(null);

        try {
            const data = await kitchenService.createKitchen(kitchenData);

            if (data.code === 200 || data.code === 201) {
                toast.success('Thêm bếp mới thành công');
                return data;
            } else {
                const errorMessage = data.message || 'Thêm bếp thất bại';
                // setError(errorMessage);
                toast.error(errorMessage);
                return null;
            }
        } catch (err) {
            console.error('❌ Add kitchen error:', err);
            const errorMessage = err.message || 'Có lỗi xảy ra khi thêm bếp';
            // setError(errorMessage);
            toast.error(errorMessage);
            throw err;
        } finally {
            setIsLoading(false);
        }
    };

    return {
        addKitchen,
        isLoading,
        // error,
        // setError, // Allow manual error clearing
    };
};
