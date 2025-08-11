import { Outlet } from "react-router-dom";
import { useEffect } from "react";
import { useAuth } from "@/lib/utils";

export const RequireAuth = () => {
  const { checkAuth, loading } = useAuth();

  useEffect(() => {
    if (loading) {
      return;
    }

    const checkAuthentication = async () => {
      await checkAuth();
    };

    checkAuthentication();
  }, [checkAuth, loading]);

  return <Outlet />;
};
