import apiClient from '@/lib/axios';

/**
 * Kitchen service
 */
const kitchenService = {
    /**
     * Create a new kitchen
     * @param {Object} kitchenData - Kitchen data
     * @param {string} kitchenData.name - Kitchen name (required)
     * @param {string} kitchenData.code - Kitchen code (required)
     * @param {string} kitchenData.description - Kitchen description
     * @param {string} kitchenData.address - Kitchen address
     * @returns {Promise} Created kitchen data
     */
    createKitchen: async (kitchenData) => {
        const response = await apiClient.post('/kitchens', {
            name: kitchenData.name,
            code: kitchenData.code,
            description: kitchenData.description || '',
            address: kitchenData.address || '',
        }, {
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${localStorage.getItem('authToken')}`,
            },
        });

        return response.data;
    },

    /**
     * Get all kitchens with pagination
     * @param {number} limit - Number of items per page
     * @param {number} offset - Offset for pagination
     * @returns {Promise} Paginated list of kitchens
     */
    getKitchens: async (limit = 10, offset = 0) => {
        const data = await apiClient.get('/kitchens', {
            params: { limit, offset }
        });
        return data;
    },

    /**
     * Get kitchen by ID
     * @param {string} id - Kitchen ID
     * @returns {Promise} Kitchen data
     */
    getKitchenById: async (id) => {
        const response = await apiClient.get(`/kitchens/${id}`);
        return response.data;
    },

    /**
     * Update kitchen
     * @param {string} id - Kitchen ID
     * @param {Object} kitchenData - Kitchen data to update
     * @returns {Promise} Updated kitchen data
     */
    updateKitchen: async (id, kitchenData) => {
        const response = await apiClient.put(`/kitchens/${id}`, kitchenData);
        return response.data;
    },

    /**
     * Delete kitchen
     * @param {string} id - Kitchen ID
     * @returns {Promise} Delete response
     */
    deleteKitchen: async (id) => {
        const response = await apiClient.delete(`/kitchens/${id}`);
        return response.data;
    },
};

export default kitchenService;
