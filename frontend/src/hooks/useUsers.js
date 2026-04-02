import { useState, useEffect, useCallback } from 'react';
import userService from '@/services/userService';
import { useToast } from '@/hooks/useToast';

/**
 * Custom hook for fetching users with pagination
 * @param {number} initialLimit - Items per page (default: 10)
 * @returns {Object} Users data, loading state, pagination controls
 */
export const useUsers = (initialLimit = 10) => {
    const [users, setUsers] = useState([]);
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
     * Fetch users from API
     */
    const fetchUsers = useCallback(async (page = currentPage) => {
        setIsLoading(true);
        setError(null);

        try {
            const offset = (page - 1) * limit;
            const data = await userService.getUsers(limit, offset);

            if (data) {
                const usersData = Array.isArray(data.users) ? data.users : [];
                setUsers(usersData);
                setTotal(data.total || 0);
                setCurrentPage(page);
            } else {
                const errorMessage = 'Không thể tải danh sách người dùng';
                setError(errorMessage);
                setUsers([]);
                toast.error(errorMessage);
            }
        } catch (err) {
            console.error('❌ Error fetching users:', err);
            const errorMessage = err.message || 'Có lỗi xảy ra khi tải danh sách người dùng';
            setError(errorMessage);
            setUsers([]);
            toast.error(errorMessage);
        } finally {
            setIsLoading(false);
        }
    }, [currentPage, limit, toast]);

    /**
     * Refresh current page
     */
    const refresh = useCallback(() => {
        fetchUsers(currentPage);
    }, [fetchUsers, currentPage]);

    /**
     * Go to next page
     */
    const nextPage = useCallback(() => {
        if (currentPage < totalPages) {
            fetchUsers(currentPage + 1);
        }
    }, [currentPage, totalPages, fetchUsers]);

    /**
     * Go to previous page
     */
    const prevPage = useCallback(() => {
        if (currentPage > 1) {
            fetchUsers(currentPage - 1);
        }
    }, [currentPage, fetchUsers]);

    /**
     * Go to specific page
     */
    const goToPage = useCallback((page) => {
        if (page >= 1 && page <= totalPages) {
            fetchUsers(page);
        }
    }, [totalPages, fetchUsers]);

    // Fetch on mount
    useEffect(() => {
        fetchUsers(1);
    }, []); // eslint-disable-line react-hooks/exhaustive-deps

    return {
        users,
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
