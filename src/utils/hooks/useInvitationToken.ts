import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { useValidateInvitationMutation } from "services/apis/user-invitation";

/**
 * Hook to handle invitation token from URL parameters
 * Automatically validates invitation when token is present in URL
 * The token contains all necessary information (workspace/board ID, user, etc.)
 * Actions list will be automatically refreshed via RTK Query invalidatesTags
 *
 * @example
 * // In any container:
 * useInvitationToken();
 * // Will detect and validate token from URL like ?token=xxx
 */
export function useInvitationToken() {
  const [searchParams, setSearchParams] = useSearchParams();
  const token = searchParams.get("token");
  const [validateInvitation, { isLoading, isSuccess, isError }] =
    useValidateInvitationMutation();

  useEffect(() => {
    if (token) {
      // Validate the invitation with token (token contains all necessary info)
      validateInvitation(token)
        .unwrap()
        .then(() => {
          // Remove token from URL after successful validation
          searchParams.delete("token");
          setSearchParams(searchParams, { replace: true });
          // Actions list will be automatically refreshed via RTK Query invalidatesTags
        })
        .catch((error) => {
          console.error("Failed to validate invitation:", error);
        });
    }
  }, [token]);

  return {
    isValidatingInvitation: isLoading,
    invitationValidated: isSuccess,
    invitationError: isError,
  };
}
