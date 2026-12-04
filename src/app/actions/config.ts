"use server";

export interface PublicConfig {
  googleAppId: string;
  googleApiKey: string;
  googleClientId: string;
}

export async function getPublicConfig(): Promise<PublicConfig> {
  return {
    googleAppId: process.env.NEXT_PUBLIC_GOOGLE_APP_ID || process.env.GOOGLE_APP_ID || "",
    googleApiKey: process.env.NEXT_PUBLIC_GOOGLE_API_KEY || process.env.GOOGLE_API_KEY || "",
    googleClientId: process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || process.env.GOOGLE_CLIENT_ID || "",
  };
}
