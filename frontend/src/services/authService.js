import apiClient from '@/lib/axios';

/**
 * Authentication service
 */
const authService = {
    /**
     * Login user
     * @param {string} username - Username
     * @param {string} password - Password
     * @returns {Promise} User data and token
     */
    login: async (username, password) => {
        const data = await apiClient.post('/auth/login', {
            username,
            password,
        });
        // Save token and user data to localStorage
        if (data && data.access_token) {
            localStorage.setItem('authToken', data.access_token);
        }
        if (data.user) {
            localStorage.setItem('user', JSON.stringify(data.user));
        }

        return data;
    },

    /**
     * Logout user
     */
    logout: async () => {
        const data = await apiClient.post('/auth/logout');

        // Save token and user data to localStorage
        if (data.code == 200) {
            localStorage.removeItem('authToken');
            localStorage.removeItem('user');
        }
        return data;
    },

    /**
     * Get current user from localStorage
     * @returns {Object|null} User object or null
     */
    getCurrentUser: () => {
        const userStr = localStorage.getItem('user');
        return userStr ? JSON.parse(userStr) : null;
    },

    /**
     * Check if user is authenticated
     * @returns {boolean}
     */
    isAuthenticated: () => {
        return !!localStorage.getItem('authToken');
    },
};

export default authService;
