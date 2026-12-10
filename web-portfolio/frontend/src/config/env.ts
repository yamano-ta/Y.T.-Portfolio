export const ENV = {
  VITE_MY_FULL_NAME: import.meta.env.VITE_MY_FULL_NAME, 
  VITE_MY_FIRST_NAME: import.meta.env.VITE_MY_FIRST_NAME,
  VITE_MY_LAST_NAME: import.meta.env.VITE_MY_LAST_NAME,
  VITE_MY_EMAIL: import.meta.env.VITE_MY_EMAIL,
} as const;