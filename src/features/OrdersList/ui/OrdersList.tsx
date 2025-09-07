import React from "react";

import { useOrdersTable } from "@/features/OrdersList/hooks/useOrdersTable";
import { OrderCard } from "@/shared/ui/OrderCard/ui/OrderCard";

export const TableOrders = React.memo(() => {
  const { orders } = useOrdersTable();

  return (
    <div className="grid  w-full grid-cols-5 gap-4 max-lg:grid-cols-3 max-sm:grid-cols-1">
      {orders.map((order) => (
        <OrderCard key={order.id} order={order} />
      ))}
    </div>
  );
});
