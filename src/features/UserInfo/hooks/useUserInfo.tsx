import { useMemo } from "react";
import { useParams } from "react-router";

import { api } from "@/shared/api/core/apiCore";

export const useUserInfo = () => {
  const { userId } = useParams();
  const { data: user } = useMemo(() => {
    return api.getUser({ userId: userId! });
  }, [userId]);
  return { user };
};
