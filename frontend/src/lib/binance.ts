import axios from "axios";

export const binoapi = axios.create({
  baseURL: "https://data-api.binance.vision/api/v3",
});

binoapi.interceptors.response.use(
  (response) => response,
  (error) => {
    if (axios.isAxiosError(error)) {
      error.message =
        error.response?.data?.message ?? "Could not reach the server.";
    }

    return Promise.reject(error);
  },
);
