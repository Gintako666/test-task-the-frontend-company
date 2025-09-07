import { ColumnDef } from "@tanstack/react-table";
import { useMemo } from "react";
import { Link } from "react-router";

import { IUser } from "../../../shared/types";

export const useUsersTableColumns = () => {
  const columns = useMemo<Array<ColumnDef<IUser>>>(
    () => [
      {
        accessorKey: "avatar",
        header: "Avatar",
        size: 75,
        cell: (info) => (
          <img
            src={info.getValue() as string}
            alt="avatar"
            className="size-5 rounded-full"
          />
        ),
      },
      {
        accessorKey: "fullName",
        header: "Full Name",
        size: 200,
        cell: (info) => {
          const userId = info.row.original.id;
          const fullName = info.getValue();
          return (
            <Link
              to={`/users/${userId}`}
              className="text-blue-600 hover:text-blue-800 hover:underline"
            >
              {fullName as string}
            </Link>
          );
        },
      },
      {
        accessorKey: "email",
        header: "Email",
        cell: (info) => info.getValue(),
      },
    ],
    [],
  );

  return { columns };
};
