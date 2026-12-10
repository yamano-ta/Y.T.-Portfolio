/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_MY_FULL_NAME: string;
  readonly VITE_MY_FIRST_NAME: string;
  readonly VITE_MY_LAST_NAME: string;
  readonly VITE_MY_EMAIL: string;
  readonly VITE_API_URL: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
