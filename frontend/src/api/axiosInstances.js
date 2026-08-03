import axios from "axios";

const api = axios.create({
    baseURL: "http://127.0.0.1:8000/api/",
});


// ========================
// Request Interceptor
// ========================

api.interceptors.request.use(
    (config) => {

        const token = sessionStorage.getItem("access");

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },
    (error) => Promise.reject(error)
);


// ========================
// Response Interceptor
// ========================

api.interceptors.response.use(

    (response) => response,

    async (error) => {

        const originalRequest = error.config;

        // If there is no response (network error)
        if (!error.response) {
            return Promise.reject(error);
        }

        // Don't refresh tokens for authentication endpoints
        const authEndpoints = [
            "token/",
            "token/refresh/",
        ];

        if (
            authEndpoints.some(endpoint =>
                originalRequest.url.includes(endpoint)
            )
        ) {
            return Promise.reject(error);
        }

        // Access token expired
        if (
            error.response.status === 401 &&
            !originalRequest._retry
        ) {

            originalRequest._retry = true;

            const refreshToken =
                sessionStorage.getItem("refresh");

            // No refresh token available
            if (!refreshToken) {

                sessionStorage.clear();
                window.location.href = "/Login";

                return Promise.reject(error);
            }

            try {

                const response = await axios.post(
                    "http://127.0.0.1:8000/api/token/refresh/",
                    {
                        refresh: refreshToken,
                    }
                );

                const newAccessToken =
                    response.data.access;

                sessionStorage.setItem(
                    "access",
                    newAccessToken
                );

                originalRequest.headers.Authorization =
                    `Bearer ${newAccessToken}`;

                return api(originalRequest);

            } catch (refreshError) {

                // Refresh token expired
                sessionStorage.clear();

                window.location.href = "/Login";

                return Promise.reject(refreshError);
            }

        }

        return Promise.reject(error);

    }

);

export default api;