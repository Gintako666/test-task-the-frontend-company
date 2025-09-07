import { useQuery } from "@tanstack/react-query";
import { useMemo } from "react";
import { useParams } from "react-router";

import { api } from "@/shared/api/core/apiCore";

export const useOrdersTable = () => {
  const params = useParams();
  const { data: orders } = useQuery({
    queryKey: ["orders", params.userId],
    queryFn: () => api.getOrders({ userId: params.userId! }),
  });

  const value = useMemo(() => {
    return {
      orders: orders || [],
    };
  }, [orders]);

  return value;
};
