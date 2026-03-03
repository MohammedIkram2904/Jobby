import { ClerkExpressRequireAuth, ClerkExpressWithAuth } from '@clerk/clerk-sdk-node';

// Middleware to strictly require authentication
export const requireAuth = ClerkExpressRequireAuth();

// Middleware to optionally attach auth info if present
export const withAuth = ClerkExpressWithAuth();
