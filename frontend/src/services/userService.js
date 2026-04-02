import apiClient from '@/lib/axios';

/**
 * User service
 */
const userService = {
    /**
     * Create a new user
     * @param {Object} userData - User data
     * @param {string} userData.email - User email (required)
     * @param {string} userData.username - Username (required, min 3, max 100)
     * @param {string} userData.password - Password (required, min 6)
     * @param {string} userData.fullname - Full name (optional)
     * @returns {Promise} Created user data
     */
    createUser: async (userData) => {
        const data = await apiClient.post('/users', {
            email: userData.email,
            username: userData.username,
            password: userData.password,
            fullname: userData.fullname || '',
        });

        return data;
    },

    /**
     * Get all users with pagination
     * @param {number} limit - Number of items per page
     * @param {number} offset - Offset for pagination
     * @returns {Promise} Paginated list of users
     */
    getUsers: async (limit = 10, offset = 0) => {
        const data = await apiClient.get('/users', {
            params: { limit, offset }
        });
        return data;
    },

    /**
     * Get user by ID
     * @param {string} id - User ID
     * @returns {Promise} User data
     */
    getUserById: async (id) => {
        const data = await apiClient.get(`/users/${id}`);
        return data;
    },

    /**
     * Update user
     * @param {string} id - User ID
     * @param {Object} userData - User data to update
     * @param {string} userData.full_name - Full name (optional)
     * @param {boolean} userData.is_active - Active status (optional)
     * @returns {Promise} Updated user data
     */
    updateUser: async (id, userData) => {
        const data = await apiClient.put(`/users/${id}`, {
            full_name: userData.full_name,
            is_active: userData.is_active,
        });
        return data;
    },

    /**
     * Delete user
     * @param {string} id - User ID
     * @returns {Promise} Delete response
     */
    deleteUser: async (id) => {
        const data = await apiClient.delete(`/users/${id}`);
        return data;
    },
};

export default userService;
