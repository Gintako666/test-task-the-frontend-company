import { useMemo } from "react";

import { api } from "@/shared/api/core/apiCore";

export const useUserInfo = () => {
  const { data: user } = useMemo(() => {
    return api.getUser({ userId: "1" });
  }, []);
  return { user };
};
