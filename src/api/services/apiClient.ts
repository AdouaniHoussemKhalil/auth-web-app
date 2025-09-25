import axios from "axios";
import { getLocalStorageItem, localStorageKeys } from "../../state/localStorageHelpers";

const API_URL = "http://localhost:8080/auth";

const apiClient = axios.create({
  baseURL: API_URL,
});

apiClient.interceptors.request.use(
  (config) => {
    const token = getLocalStorageItem(localStorageKeys.token) as string;
    if (token) {
      config.headers["Authorization"] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default apiClient;
