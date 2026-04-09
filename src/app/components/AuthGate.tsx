import React from "react";
import { Navigate } from "react-router";
import { getStoredUser } from "./authStore";

/**
 * AuthGate renders at the `/` index route.
 * If a user session exists in localStorage, redirect to Home.
 * Otherwise redirect to onboarding.
 */
export function AuthGate() {
  const user = getStoredUser();
  return user ? <Navigate to="/home" replace /> : <Navigate to="/onboarding" replace />;
}