import React, { lazy } from "react";
import { Link } from "react-router";

import { UserInfo } from "@/features/UserInfo/ui/UserInfo";

const TableOrders = lazy(() =>
  import("@/features/OrdersList/ui/OrdersList").then((module) => ({
    default: module.TableOrders,
  })),
);

export const UserPage = () => {
  return (
    <div className="flex flex-col gap-4 items-start justify-start">
      <Link
        to="/"
        className="text-blue-600 hover:text-blue-800 hover:underline text-left"
      >
        Back
      </Link>
      <UserInfo />
      <TableOrders />
    </div>
  );
};
