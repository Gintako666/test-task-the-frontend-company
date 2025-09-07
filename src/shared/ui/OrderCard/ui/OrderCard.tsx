import React from "react";

import { IOrder } from "@/features/UsersTable/types/IOrder";

export const OrderCard = ({ order }: { order: IOrder }) => {
  return (
    <div className="border border-gray-200 rounded-md p-4 flex flex-col items-start max-lg:text-xs">
      <span>Number: {order.number}</span>
      <span>
        Price: {order.price} {order.currency}
      </span>
      <span>
        Created: {new Date(order.createdAt * 1000).toLocaleDateString()}
      </span>
    </div>
  );
};
