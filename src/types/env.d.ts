declare namespace NodeJS {
  interface ProcessEnv {
    NEXT_PUBLIC_KAGRA_API_URL?: string;
    NEXT_PUBLIC_LINE_URL?: string;
    NEXT_PUBLIC_SITE_URL?: string;
    NEXT_PUBLIC_KAGRA_IMAGE_HOST?: string;
    KAGRA_SYSTEM_API_URL?: string;
    VERCEL_URL?: string;
  }
}
