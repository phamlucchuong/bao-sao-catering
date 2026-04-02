import axios from 'axios';

// Create axios instance với cấu hình cơ bản
const apiClient = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:1323/api/v1',
    headers: {
        'Content-Type': 'application/json',
    },
    timeout: 10000,
});

// Request interceptor - Tự động đính kèm Token
apiClient.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('authToken');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

// Response interceptor - Bóc tách dữ liệu và xử lý lỗi tập trung
apiClient.interceptors.response.use(
    (response) => {
        // Ghi log để debug trong quá trình phát triển
        console.log('✅ API Success:', response.config.url);

        /**
         * QUAN TRỌNG: Bóc tách dữ liệu.
         * Server trả về: { code: 200, message: "success", data: { access_token, ... } }
         * Chúng ta sẽ trả về thẳng `response.data.data` để ở Service dùng luôn.
         */
        const serverResponse = response.data;

        // Nếu Server trả về code không phải 200 (lỗi nghiệp vụ)
        if (serverResponse && !serverResponse.ok) {
            return Promise.reject({
                status: serverResponse.code,
                message: serverResponse.message || 'Lỗi nghiệp vụ',
                data: serverResponse.data,
            });
        }

        // Trả về phần dữ liệu thực tế (payload)
        return serverResponse.data;
    },
    (error) => {
        console.error('❌ API Error:', error.config?.url, error.response?.status);

        if (error.response) {
            const { status, data } = error.response;

            // Xử lý khi Token hết hạn hoặc không hợp lệ
            if (status === 401) {
                if (!error.config.url.includes('/auth/login')) {
                    console.warn('🚪 Phiên đăng nhập hết hạn - Đang chuyển hướng...');
                    localStorage.removeItem('authToken');
                    localStorage.removeItem('user');

                    // Chỉ redirect khi không phải đang ở trang login để tránh loop
                    if (window.location.pathname !== '/login') {
                        window.location.href = '/login';
                    }
                }
            }

            return Promise.reject({
                status,
                message: data?.message || 'Đã xảy ra lỗi hệ thống',
                data: data?.data,
            });
        }

        return Promise.reject({
            message: error.message || 'Không thể kết nối đến máy chủ',
        });
    }
);

export default apiClient;