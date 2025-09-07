import React from "react";

import { Table } from "@/shared/ui/Table/ui/Table";

import { Filters } from "./Filters";
import { TableBody } from "./TableBody";
import { TableHeader } from "./TableHeader";
import { useUsersTable } from "../hooks/useUsersTable";
import { TableWrapper } from "../providers/TableContext";

export const TableUsers = () => {
  const value = useUsersTable();

  return (
    <div className="border border-gray-200 rounded-md p-4">
      <TableWrapper value={value}>
        <Filters />
        {value.table.getRowModel().rows.length > 0 ? (
          <div
            className="space-y-4 w-full relative h-[600px] overflow-auto border border-gray-200"
            ref={value.parentRef}
          >
            <Table style={{ height: `${value.virtualizer.getTotalSize()}px` }}>
              <TableHeader />
              <TableBody />
            </Table>
          </div>
        ) : (
          <div>No users found</div>
        )}
      </TableWrapper>
    </div>
  );
};
