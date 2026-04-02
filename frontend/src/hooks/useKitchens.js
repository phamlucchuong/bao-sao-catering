import { useState, useEffect, useCallback } from 'react';
import kitchenService from '@/services/kitchenService';
import { useToast } from '@/hooks/useToast';

/**
 * Custom hook for fetching kitchens with pagination
 * @param {number} initialLimit - Items per page (default: 10)
 * @returns {Object} Kitchens data, loading state, pagination controls
 */
export const useKitchens = (initialLimit = 10) => {
    const [kitchens, setKitchens] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);
    const { toast } = useToast();

    // Pagination state
    const [currentPage, setCurrentPage] = useState(1);
    const [limit] = useState(initialLimit);
    const [total, setTotal] = useState(0);

    // Calculate total pages
    const totalPages = Math.ceil(total / limit);

    /**
     * Fetch kitchens from API
     */
    const fetchKitchens = useCallback(async (page = currentPage) => {
        setIsLoading(true);
        setError(null);

        try {
            const offset = (page - 1) * limit;
            const data = await kitchenService.getKitchens(limit, offset);
            if (data) {
                setKitchens(data.items || []);
                setTotal(data.total || 0);
                setCurrentPage(page);
            } else {
                const errorMessage = data.message || 'Không thể tải danh sách bếp';
                setError(errorMessage);
                toast.error(errorMessage);
            }
        } catch (err) {
            const errorMessage = err.message || 'Có lỗi xảy ra khi tải danh sách bếp';
            setError(errorMessage);
            toast.error(errorMessage);
        } finally {
            setIsLoading(false);
        }
    }, [currentPage, limit, toast]);

    /**
     * Refresh current page
     */
    const refresh = useCallback(() => {
        fetchKitchens(currentPage);
    }, [fetchKitchens, currentPage]);

    /**
     * Go to next page
     */
    const nextPage = useCallback(() => {
        if (currentPage < totalPages) {
            fetchKitchens(currentPage + 1);
        }
    }, [currentPage, totalPages, fetchKitchens]);

    /**
     * Go to previous page
     */
    const prevPage = useCallback(() => {
        if (currentPage > 1) {
            fetchKitchens(currentPage - 1);
        }
    }, [currentPage, fetchKitchens]);

    /**
     * Go to specific page
     */
    const goToPage = useCallback((page) => {
        if (page >= 1 && page <= totalPages) {
            fetchKitchens(page);
        }
    }, [totalPages, fetchKitchens]);

    // Fetch on mount
    useEffect(() => {
        fetchKitchens(1);
    }, []); // eslint-disable-line react-hooks/exhaustive-deps

    return {
        kitchens,
        isLoading,
        error,
        currentPage,
        totalPages,
        total,
        limit,
        nextPage,
        prevPage,
        goToPage,
        refresh,
    };
};
