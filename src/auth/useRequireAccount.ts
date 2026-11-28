import { useLocation, useNavigate } from "react-router-dom";
import { useToast } from "@/components/cc/toast";
import { useAuth } from "./AuthProvider";

/**
 * Guests can browse everything. Actions that need an account call this
 * first: it returns true for a signed-in user with a profile, otherwise it
 * explains why and sends them to sign up, then back to where they were.
 */
export function useRequireAccount() {
  const { user, profile } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const { pathname, search } = useLocation();

  return (why: string) => {
    if (user && profile) return true;
    const next = encodeURIComponent(pathname + search);
    if (user && !profile) {
      navigate(`/welcome?next=${next}`);
      return false;
    }
    toast({ message: `Create a free account to ${why}.` });
    navigate(`/sign-in?next=${next}`);
    return false;
  };
}
