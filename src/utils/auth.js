import { STORAGE_KEYS } from "./constants";

export const getStoredUser = () => {
  const user = localStorage.getItem(STORAGE_KEYS.AUTH_USER);
  return user ? JSON.parse(user) : null;
};

export const setStoredUser = (user) => {
  localStorage.setItem(STORAGE_KEYS.AUTH_USER, JSON.stringify(user));
};

export const setStoredToken = (token) => {
  localStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, token);
};

export const clearStoredUser = () => {
  localStorage.removeItem(STORAGE_KEYS.AUTH_USER);
  localStorage.removeItem(STORAGE_KEYS.AUTH_TOKEN);
};

export const isAuthenticated = () => Boolean(getStoredUser());
