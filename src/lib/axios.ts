import axios from "axios";

const isBrowser = typeof window !== "undefined";

export const axiosInstance = axios.create({
  baseURL: isBrowser
    ? "/api"
    : `${process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000"}/api`,
  withCredentials: true,
});