import {
  clearAccessToken,
  getAccessToken,
  setAccessToken,
} from "./tokenStore.ts";

const BASE_URL = "http://localhost:8080/api/v1";

let isRefreshing = false;
let failedQueue: Array<{
  resolve: (token: string) => void;
  reject: (err: unknown) => void;
}> = [];

const processQueue = (error: unknown, token: string | null = null) => {
  failedQueue.forEach((p) => {
    if (error) p.reject(error);
    else p.resolve(token!);
  });
  failedQueue = [];
};

export const authFetch = async (
  endpoint: string,
  options: RequestInit = {},
): Promise<Response> => {
  const response = await fetch(`${BASE_URL}${endpoint}`, {
    ...options,
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${getAccessToken()}`,
      ...options.headers,
    },
  });

  if (response.status === 401) {
    if (isRefreshing) {
      return new Promise((resolve, reject) => {
        failedQueue.push({ resolve, reject });
      }).then((token) => {
        return fetch(`${BASE_URL}${endpoint}`, {
          ...options,
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
            ...options.headers,
          },
        });
      });
    }

    isRefreshing = true;

    try {
      const refreshResponse = await fetch(`${BASE_URL}/auth/refresh`, {
        method: "POST",
        credentials: "include",
      });

      if (!refreshResponse.ok) {
        processQueue(new Error("Refresh failed"), null);
        clearAccessToken();
        window.location.href = "/login";
        return response;
      }

      const result = await refreshResponse.json();
      setAccessToken(result.accessToken);
      processQueue(null, result.accessToken);

      return fetch(`${BASE_URL}${endpoint}`, {
        ...options,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${result.accessToken}`,
          ...options.headers,
        },
      });
    } catch (error) {
      processQueue(error, null);
      clearAccessToken();
      window.location.href = "/login";
      return response;
    } finally {
      isRefreshing = false;
    }
  }
  return response;
};
