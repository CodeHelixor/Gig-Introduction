"use client";

import { GoogleLogin } from "@react-oauth/google";
import { LogOut } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "@/lib/auth-context";

export function GoogleSignIn() {
  const { user, signInWithCredential, signOut } = useAuth();
  const hasClientId = Boolean(process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID);

  if (user) {
    return (
      <motion.div
        initial={{ opacity: 0, x: 8 }}
        animate={{ opacity: 1, x: 0 }}
        className="flex items-center gap-3"
      >
        {user.picture ? (
          <img
            src={user.picture}
            alt=""
            className="h-8 w-8 rounded-full ring-1 ring-border"
          />
        ) : (
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent-soft text-xs font-medium">
            {user.name.charAt(0).toUpperCase()}
          </span>
        )}
        <span className="hidden max-w-[140px] truncate text-sm text-muted sm:block">
          {user.email}
        </span>
        <button
          type="button"
          onClick={signOut}
          className="flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs font-medium transition-colors hover:bg-accent-soft"
          aria-label="Sign out"
        >
          <LogOut className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Sign out</span>
        </button>
      </motion.div>
    );
  }

  return (
    <div className="flex flex-col items-end gap-1">
      <AnimatePresence mode="wait">
        {hasClientId ? (
          <motion.div
            key="login"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <GoogleLogin
              onSuccess={(res) => {
                if (res.credential) signInWithCredential(res.credential);
              }}
              onError={() => {}}
              theme="outline"
              size="medium"
              text="signin_with"
              shape="pill"
            />
          </motion.div>
        ) : (
          <motion.span
            key="hint"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="rounded-full border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs text-amber-800"
            title="Add NEXT_PUBLIC_GOOGLE_CLIENT_ID to .env.local"
          >
            Set Google Client ID in .env.local
          </motion.span>
        )}
      </AnimatePresence>
    </div>
  );
}
