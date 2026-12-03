import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from './useRedux';
import { verifySession } from '../store/slices/authSlice';

/**
 * useAuthVerification
 *
 * Fires GET /auth/me once on mount (i.e. every page load / hard refresh).
 *
 * - If the token is valid  → Redux is updated with fresh user data.
 * - If the token is expired (401) → authSlice clears state & localStorage;
 *   ProtectedRoute then redirects to /login.
 *
 * Only runs when a token exists in localStorage to avoid unnecessary
 * network calls for unauthenticated visitors.
 */
export const useAuthVerification = () => {
  const dispatch = useAppDispatch();
  const { token, isVerifying } = useAppSelector((state) => state.auth);

  useEffect(() => {
    // Only verify if there is a stored token
    if (token) {
      dispatch(verifySession());
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Run once on mount only

  return { isVerifying };
};
