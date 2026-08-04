"use client";

import { signOut } from "next-auth/react";

/**
 * Clears the NextAuth session, then navigates on the current origin.
 * Avoids NextAuth building the redirect from NEXTAUTH_URL (which may be
 * http://localhost:3000 in a misconfigured production env).
 */
export async function handleSignOut(callbackPath = "/") {
  await signOut({ redirect: false });
  window.location.assign(callbackPath);
}
