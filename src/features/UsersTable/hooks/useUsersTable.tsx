import {
  ColumnDef,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { useVirtualizer } from "@tanstack/react-virtual";
import { useMemo, useRef, useState } from "react";
import { Link } from "react-router";

import { api } from "@/shared/api/core/apiCore";

import { IFilter, IUser } from "../types";

export const useUsersTable = () => {
  const [filters, setFilters] = useState<IFilter>({
    gender: "",
    country: "",
    search: "",
  });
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
  const { data } = useMemo(() => {
    return api.getUsers(filters);
  }, [filters]);
  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    debugTable: true,
  });
  const { rows } = table.getRowModel();
  const parentRef = useRef<HTMLDivElement>(null);
  const virtualizer = useVirtualizer({
    count: rows.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 35,
    overscan: 10,
  });

  const value = useMemo(() => {
    return {
      table,
      parentRef,
      virtualizer,
      filters,
      setFilters,
    };
  }, [table, parentRef, virtualizer, filters, setFilters]);

  return value;
};
