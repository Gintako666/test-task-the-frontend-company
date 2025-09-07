import { flexRender } from "@tanstack/react-table";

import { TableHead, TableRow } from "@/shared/ui/Table/ui/Table";
import { TableHeader as TableHeaderUI } from "@/shared/ui/Table/ui/Table";

import { useTableContext } from "../providers/TableContext";
export function TableHeader() {
  const { table } = useTableContext();

  return (
    <TableHeaderUI className="h-10 sticky top-0 left-0  z-10 border-b">
      {table.getHeaderGroups().map((headerGroup) => (
        <TableRow
          key={headerGroup.id}
          className="absolute top-0 left-0 w-full bg-gray-100 hover:bg-gray-100"
        >
          {headerGroup.headers.map((header) => {
            return (
              <TableHead
                key={header.id}
                style={{ width: header.getSize() }}
                className="text-left  px-4 text-sm font-medium text-gray-900 border-r last:border-r-0"
              >
                {header.isPlaceholder ? null : (
                  <div
                    {...{
                      className: header.column.getCanSort()
                        ? "cursor-pointer select-none flex items-center gap-2"
                        : "flex items-center",
                      onClick: header.column.getToggleSortingHandler(),
                    }}
                  >
                    {flexRender(
                      header.column.columnDef.header,
                      header.getContext(),
                    )}
                  </div>
                )}
              </TableHead>
            );
          })}
        </TableRow>
      ))}
    </TableHeaderUI>
  );
}
