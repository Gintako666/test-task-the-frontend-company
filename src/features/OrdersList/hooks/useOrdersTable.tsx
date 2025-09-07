import { useMemo } from "react";
import { useParams } from "react-router";

import { api } from "@/shared/api/core/apiCore";

export const useOrdersTable = () => {
  const params = useParams();
  const { data: orders } = useMemo(() => {
    return api.getOrders({ userId: params.userId! });
  }, [params.userId]);

  const value = useMemo(() => {
    return {
      orders,
    };
  }, [orders]);

  return value;
};
