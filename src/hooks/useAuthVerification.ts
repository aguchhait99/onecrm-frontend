import { useAppSelector } from './useRedux';

/**
 * useAuthVerification
 *
 * Temporarily bypassed: skips GET /auth/me verification on mount so users
 * proceed directly to the dashboard after login without an extra profile check.
 */
export const useAuthVerification = () => {
  const { isVerifying } = useAppSelector((state) => state.auth);

  return { isVerifying };
};
