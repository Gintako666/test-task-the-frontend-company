import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router";

import { api } from "@/shared/api/core/apiCore";

export const useUserInfo = () => {
  const { userId } = useParams();
  const { data: user } = useQuery({
    queryKey: ["user", userId],
    queryFn: () => api.getUser({ userId: userId! }),
  });
  return { user };
};
