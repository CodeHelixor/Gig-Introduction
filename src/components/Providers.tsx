"use client";

import { GoogleOAuthProvider } from "@react-oauth/google";
import { AuthProvider } from "@/lib/auth-context";

const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || "";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <GoogleOAuthProvider clientId={clientId || "placeholder.apps.googleusercontent.com"}>
      <AuthProvider>{children}</AuthProvider>
    </GoogleOAuthProvider>
  );
}
