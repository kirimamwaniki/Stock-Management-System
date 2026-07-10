import axios from "axios";

const api = axios.create({
    baseURL: "http://127.0.0.1:8000/api/"
});

api.interceptors.request.use((config) => {
    const token = localStorage.getItem("access");

    console.log("Token:", token);

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    console.log("Headers:", config.headers);

    return config;
});


api.interceptors.response.use(

    (response) => response,

    async (error) => {

        const originalRequest = error.config;

        if (
            error.response?.status === 401 &&
            !originalRequest._retry
        ) {

            originalRequest._retry = true;

            const refreshToken =
                localStorage.getItem("refresh");

            try {

                const response = await axios.post(
                    "http://127.0.0.1:8000/api/token/refresh/",
                    {
                        refresh: refreshToken
                    }
                );

                localStorage.setItem(
                    "access",
                    response.data.access
                );

                originalRequest.headers.Authorization =
                    `Bearer ${response.data.access}`;

                return api(originalRequest);

            }
            catch (refreshError) {

                localStorage.removeItem("access");
                localStorage.removeItem("refresh");
                localStorage.removeItem("role");

                window.location.href = "/";

                return Promise.reject(refreshError);
            }

        }

        return Promise.reject(error);

    }
);

export default api;