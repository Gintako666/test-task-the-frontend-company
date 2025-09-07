import { useQuery } from "@tanstack/react-query";
import { getCoreRowModel, useReactTable } from "@tanstack/react-table";
import { useVirtualizer } from "@tanstack/react-virtual";
import { useMemo, useRef, useState } from "react";

import { api } from "@/shared/api/core/apiCore";

import { useUsersTableColumns } from "./useUsersTableColumns";
import { IFilter } from "../../../shared/types";

export const useUsersTable = () => {
  const [filters, setFilters] = useState<IFilter>({
    gender: "",
    country: "",
    search: "",
  });
  const { columns } = useUsersTableColumns();
  const { data } = useQuery({
    queryKey: ["users", filters],
    queryFn: () => api.getUsers(filters),
  });

  const table = useReactTable({
    data: data || [],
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
